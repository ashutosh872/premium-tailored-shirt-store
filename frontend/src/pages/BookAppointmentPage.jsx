import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { STORES, TIME_SLOTS } from '../data/catalog';
import { useBespokeStore } from '../store/useBespokeStore';

export default function BookAppointmentPage() {
  const { appointments, bookAppointment } = useBespokeStore();
  const navigate = useNavigate();

  const [mode, setMode] = useState('Visit a Store'); // 'Visit a Store' | 'Home Stylist Visit'
  const [city, setCity] = useState('Mumbai');
  const [selectedStore, setSelectedStore] = useState(STORES['Mumbai'][0]);

  const [pincode, setPincode] = useState('');
  const [pincodeOk, setPincodeOk] = useState(null);
  const [address, setAddress] = useState('');

  const days = Array.from({ length: 7 }, (_, i) => {
    const d = new Date(Date.now() + i * 86400000);
    return d.toISOString().slice(0, 10);
  });
  const [date, setDate] = useState(days[1]);
  const [slot, setSlot] = useState('03:00 PM');
  const [error, setError] = useState('');

  const locationName = mode === 'Visit a Store' ? selectedStore.name : `Home Visit (${pincode || 'India'})`;

  const isTaken = (s) =>
    appointments.some(
      (a) => a.status !== 'Cancelled' && a.date === date && a.slot === s && a.locationName === locationName
    );

  const checkPincode = () => {
    setPincodeOk(/^\d{6}$/.test(pincode));
  };

  const handleConfirm = (e) => {
    e.preventDefault();
    if (mode === 'Home Stylist Visit' && (!/^\d{6}$/.test(pincode) || !address.trim())) {
      setError('Please enter a valid 6-digit serviceable pincode and full address.');
      return;
    }
    const res = bookAppointment({
      type: mode,
      city: mode === 'Visit a Store' ? city : 'Home Service',
      locationName,
      address: mode === 'Visit a Store' ? selectedStore.address : `${address} (${pincode})`,
      date,
      slot
    });
    if (res.error) {
      setError(res.error);
      return;
    }
    navigate('/account?tab=appointments');
  };

  return (
    <div className="container" style={{ maxWidth: '980px', padding: '48px 24px 80px' }}>
      <div className="uppercase-tracked" style={{ fontSize: '0.72rem', color: '#A68A64', marginBottom: '8px' }}>Omnichannel Concierge</div>
      <h1 className="font-serif" style={{ fontSize: '2.4rem', margin: '0 0 24px' }}>Book a Master Stylist</h1>

      {/* Mode Toggle */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', border: '1px solid #E5E5E5', marginBottom: '32px' }}>
        {['Visit a Store', 'Home Stylist Visit'].map((m) => (
          <button
            key={m}
            type="button"
            onClick={() => { setMode(m); setError(''); }}
            style={{
              padding: '14px',
              border: 'none',
              background: mode === m ? '#111111' : '#FFFFFF',
              color: mode === m ? '#FFFFFF' : '#111111',
              fontSize: '0.78rem',
              textTransform: 'uppercase',
              letterSpacing: '0.12em',
              cursor: 'pointer'
            }}
          >
            {m}
          </button>
        ))}
      </div>

      <form onSubmit={handleConfirm} style={{ display: 'flex', flexDirection: 'column', gap: '28px' }}>
        {mode === 'Visit a Store' ? (
          <div>
            <div className="uppercase-tracked" style={{ fontSize: '0.72rem', color: '#666666', marginBottom: '10px' }}>1. Select City &amp; Atelier</div>
            <div style={{ display: 'flex', gap: '10px', marginBottom: '16px' }}>
              {Object.keys(STORES).map((c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => { setCity(c); setSelectedStore(STORES[c][0]); }}
                  style={{
                    padding: '10px 18px',
                    border: city === c ? '1px solid #A68A64' : '1px solid #E5E5E5',
                    background: city === c ? '#F6F5F3' : '#FFFFFF',
                    cursor: 'pointer',
                    fontSize: '0.85rem'
                  }}
                >
                  {c}
                </button>
              ))}
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
              {STORES[city].map((st) => (
                <div
                  key={st.id}
                  style={{
                    border: selectedStore.id === st.id ? '1px solid #A68A64' : '1px solid #E5E5E5',
                    background: selectedStore.id === st.id ? '#F6F5F3' : '#FFFFFF',
                    padding: '20px'
                  }}
                >
                  <strong style={{ display: 'block', marginBottom: '6px' }}>{st.name}</strong>
                  <div style={{ fontSize: '0.85rem', color: '#666666', marginBottom: '6px' }}>{st.address}</div>
                  <div style={{ fontSize: '0.78rem', color: '#666666', marginBottom: '14px' }}>Hours: {st.hours}</div>
                  <button type="button" className="btn-outline" style={{ padding: '8px 16px' }} onClick={() => setSelectedStore(st)}>
                    {selectedStore.id === st.id ? 'Selected' : 'Select Store'}
                  </button>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div style={{ background: '#F6F5F3', border: '1px solid #E5E5E5', padding: '24px', display: 'flex', flexDirection: 'column', gap: '14px' }}>
            <div className="uppercase-tracked" style={{ fontSize: '0.72rem', color: '#666666' }}>1. Pincode Serviceability &amp; Address</div>
            <div style={{ display: 'flex', gap: '10px' }}>
              <input
                type="text"
                maxLength={6}
                value={pincode}
                onChange={(e) => setPincode(e.target.value)}
                placeholder="Enter 6-digit Pincode (e.g. 400001)"
                style={{ flex: 1, padding: '12px', border: '1px solid #E5E5E5', background: '#FFFFFF' }}
              />
              <button type="button" className="btn-outline" onClick={checkPincode}>Check</button>
            </div>
            {pincodeOk === true && <div style={{ fontSize: '0.82rem', color: '#111111' }}>Serviceable: Master Stylist available in {pincode}.</div>}
            {pincodeOk === false && <div style={{ fontSize: '0.82rem', color: '#A68A64' }}>Please enter a valid 6-digit Indian pincode.</div>}
            <textarea
              rows={3}
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              placeholder="Full Street Address, Apartment / Office Suite, Landmark"
              style={{ width: '100%', padding: '12px', border: '1px solid #E5E5E5', background: '#FFFFFF' }}
            />
          </div>
        )}

        {/* 7-Day Date Strip */}
        <div>
          <div className="uppercase-tracked" style={{ fontSize: '0.72rem', color: '#666666', marginBottom: '10px' }}>2. Select Date</div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: '8px' }}>
            {days.map((d) => (
              <button
                key={d}
                type="button"
                onClick={() => setDate(d)}
                style={{
                  padding: '10px 4px',
                  border: date === d ? '1px solid #A68A64' : '1px solid #E5E5E5',
                  background: date === d ? '#F6F5F3' : '#FFFFFF',
                  fontSize: '0.78rem',
                  cursor: 'pointer'
                }}
              >
                {d.slice(5)}
              </button>
            ))}
          </div>
        </div>

        {/* 1-Hour Time Slots */}
        <div>
          <div className="uppercase-tracked" style={{ fontSize: '0.72rem', color: '#666666', marginBottom: '10px' }}>3. Select Time Slot</div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '10px' }}>
            {TIME_SLOTS.map((s) => {
              const taken = isTaken(s);
              return (
                <button
                  key={s}
                  type="button"
                  disabled={taken}
                  onClick={() => setSlot(s)}
                  style={{
                    padding: '12px',
                    border: slot === s ? '1px solid #A68A64' : '1px solid #E5E5E5',
                    background: taken ? '#F6F5F3' : slot === s ? '#111111' : '#FFFFFF',
                    color: taken ? '#999999' : slot === s ? '#FFFFFF' : '#111111',
                    cursor: taken ? 'not-allowed' : 'pointer',
                    fontSize: '0.84rem'
                  }}
                >
                  {s} {taken ? '(Booked)' : ''}
                </button>
              );
            })}
          </div>
        </div>

        {error && <div style={{ border: '1px solid #A68A64', padding: '12px', background: '#F6F5F3', fontSize: '0.85rem' }}>{error}</div>}

        <button type="submit" className="btn-primary" style={{ alignSelf: 'flex-start' }}>
          Confirm Appointment
        </button>
      </form>
    </div>
  );
}
