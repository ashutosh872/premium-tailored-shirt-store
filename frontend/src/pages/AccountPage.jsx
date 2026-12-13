import React, { useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { useBespokeStore } from '../store/useBespokeStore';

export default function AccountPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const tab = searchParams.get('tab') || 'orders';

  const { orders, appointments, fitProfiles, cancelOrder, approveTrialFit, requestAlteration } = useBespokeStore();
  const [altOrderId, setAltOrderId] = useState(null);
  const [altNotes, setAltNotes] = useState('');

  const handleAlterationSubmit = (e) => {
    e.preventDefault();
    if (!altNotes.trim()) return;
    requestAlteration(altOrderId, altNotes.trim());
    setAltOrderId(null);
    setAltNotes('');
  };

  return (
    <div className="container" style={{ maxWidth: '1040px', padding: '48px 24px 80px' }}>
      <div className="uppercase-tracked" style={{ fontSize: '0.72rem', color: '#A68A64', marginBottom: '6px' }}>Client Portal</div>
      <h1 className="font-serif" style={{ fontSize: '2.4rem', margin: '0 0 24px' }}>My Account</h1>

      {/* URL-Synced Tabs */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', border: '1px solid #E5E5E5', marginBottom: '32px' }}>
        {[
          ['orders', `Orders (${orders.length})`],
          ['appointments', `Appointments (${appointments.length})`],
          ['profiles', `Saved Fit Profiles (${fitProfiles.length})`]
        ].map(([key, label]) => (
          <button
            key={key}
            type="button"
            onClick={() => setSearchParams({ tab: key })}
            style={{
              padding: '14px',
              border: 'none',
              borderRight: key !== 'profiles' ? '1px solid #E5E5E5' : 'none',
              background: tab === key ? '#111111' : '#FFFFFF',
              color: tab === key ? '#FFFFFF' : '#111111',
              fontSize: '0.75rem',
              textTransform: 'uppercase',
              letterSpacing: '0.12em',
              cursor: 'pointer'
            }}
          >
            {label}
          </button>
        ))}
      </div>

      {/* Orders Tab */}
      {tab === 'orders' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          {orders.map((ord) => (
            <div key={ord.id} style={{ border: '1px solid #E5E5E5', padding: '24px', background: '#FFFFFF' }}>
              <div className="hairline-b" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingBottom: '12px', marginBottom: '14px', flexWrap: 'wrap', gap: '12px' }}>
                <div>
                  <strong>{ord.id}</strong> &middot; <span style={{ fontSize: '0.84rem', color: '#666666' }}>{ord.date}</span>
                </div>
                <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
                  <span className="uppercase-tracked" style={{ fontSize: '0.72rem', padding: '4px 10px', border: '1px solid #A68A64', color: '#111111', background: '#F6F5F3' }}>
                    {ord.status}
                  </span>
                  <strong>₹{ord.total.toLocaleString('en-IN')}</strong>
                </div>
              </div>

              {ord.items.map((item, idx) => (
                <div key={idx} style={{ fontSize: '0.86rem', marginBottom: '10px' }}>
                  <strong>{item.name}</strong> — ₹{item.price.toLocaleString('en-IN')}
                  <div style={{ color: '#666666' }}>
                    {item.style.collar} Collar &middot; {item.style.cuff} Cuff &middot; {item.style.placket} Placket &middot; {item.style.pocket}
                    {item.monogram?.text ? ` · Monogram: ${item.monogram.text} (${item.monogram.placement})` : ''}
                    <br />
                    Sizing: {item.sizing.label}
                  </div>
                </div>
              ))}

              {ord.alterationNotes && (
                <div style={{ background: '#F6F5F3', padding: '10px 12px', fontSize: '0.82rem', marginTop: '10px', border: '1px solid #E5E5E5' }}>
                  <strong>Alteration Notes:</strong> {ord.alterationNotes}
                </div>
              )}

              <div style={{ display: 'flex', gap: '12px', marginTop: '16px', flexWrap: 'wrap' }}>
                {ord.status === 'Pre-Cut' && (
                  <button type="button" className="btn-outline" style={{ padding: '8px 16px' }} onClick={() => cancelOrder(ord.id)}>
                    Cancel Pre-Cut Order
                  </button>
                )}
                {ord.status === 'Trial-Fit Delivered' && (
                  <>
                    <button type="button" className="btn-primary" style={{ padding: '8px 16px' }} onClick={() => approveTrialFit(ord.id)}>
                      Approve Trial-Fit &amp; Stitch Remaining
                    </button>
                    <button type="button" className="btn-outline" style={{ padding: '8px 16px' }} onClick={() => setAltOrderId(ord.id)}>
                      Request Alteration
                    </button>
                  </>
                )}
              </div>

              {altOrderId === ord.id && (
                <form onSubmit={handleAlterationSubmit} style={{ marginTop: '16px', background: '#F6F5F3', padding: '16px', border: '1px solid #E5E5E5' }}>
                  <textarea
                    rows={2}
                    required
                    value={altNotes}
                    onChange={(e) => setAltNotes(e.target.value)}
                    placeholder="Describe fit adjustments (e.g. taper waist by 0.5 in, shorten sleeve by 0.25 in)..."
                    style={{ width: '100%', padding: '10px', border: '1px solid #E5E5E5', marginBottom: '10px' }}
                  />
                  <div style={{ display: 'flex', gap: '10px' }}>
                    <button type="submit" className="btn-primary" style={{ padding: '8px 16px' }}>Submit Alteration</button>
                    <button type="button" className="btn-outline" style={{ padding: '8px 16px' }} onClick={() => setAltOrderId(null)}>Cancel</button>
                  </div>
                </form>
              )}
            </div>
          ))}
        </div>
      )}

      {/* Appointments Tab */}
      {tab === 'appointments' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
            <Link to="/book-appointment" className="btn-primary" style={{ padding: '10px 20px' }}>Book New Appointment</Link>
          </div>
          {appointments.map((apt) => (
            <div key={apt.id} style={{ border: '1px solid #E5E5E5', padding: '20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px' }}>
              <div>
                <div className="uppercase-tracked" style={{ fontSize: '0.7rem', color: '#A68A64' }}>{apt.id} &middot; {apt.type}</div>
                <strong style={{ fontSize: '1.05rem' }}>{apt.locationName}</strong>
                <div style={{ fontSize: '0.84rem', color: '#666666' }}>{apt.address}</div>
                <div style={{ fontSize: '0.84rem', marginTop: '4px' }}>{apt.date} at <strong>{apt.slot}</strong></div>
              </div>
              <span className="uppercase-tracked" style={{ fontSize: '0.72rem', padding: '6px 12px', border: '1px solid #E5E5E5', background: '#F6F5F3' }}>
                {apt.status}
              </span>
            </div>
          ))}
        </div>
      )}

      {/* Fit Profiles Tab */}
      {tab === 'profiles' && (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '16px' }}>
          {fitProfiles.map((p) => (
            <div key={p.id} style={{ border: '1px solid #E5E5E5', padding: '20px', background: '#F6F5F3' }}>
              <div className="uppercase-tracked" style={{ fontSize: '0.7rem', color: '#A68A64', marginBottom: '4px' }}>{p.preferredFit} Fit</div>
              <strong style={{ fontSize: '1.1rem', display: 'block', marginBottom: '10px' }}>{p.name}</strong>
              <div style={{ fontSize: '0.85rem', color: '#111111' }}>
                Collar: {p.collar}&Prime; &middot; Chest: {p.chest}&Prime; &middot; Waist: {p.waist}&Prime; &middot; Shoulder: {p.shoulder}&Prime; &middot; Sleeve: {p.sleeve}&Prime;
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
