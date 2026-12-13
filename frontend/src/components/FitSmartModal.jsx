import React, { useState } from 'react';
import { useBespokeStore } from '../store/useBespokeStore';

export default function FitSmartModal({ open, onClose, onSelectProfile }) {
  const saveFitProfile = useBespokeStore((s) => s.saveFitProfile);
  const [name, setName] = useState('My Custom Fit');
  const [heightCm, setHeightCm] = useState('178');
  const [weightKg, setWeightKg] = useState('75');
  const [bodyType, setBodyType] = useState('Athletic');
  const [preferredFit, setPreferredFit] = useState('Tailored');
  const [collarSize, setCollarSize] = useState('15.5');

  if (!open) return null;

  const h = parseFloat(heightCm) || 175;
  const w = parseFloat(weightKg) || 74;
  const fitEase = preferredFit === 'Slim' ? 0 : preferredFit === 'Tailored' ? 1.5 : 3.0;
  const bodyAdj = bodyType === 'Broad' ? 1.0 : bodyType === 'Lean' ? -1.0 : 0;

  const chest = (36 + (w - 60) * 0.25 + fitEase + bodyAdj).toFixed(1);
  const waist = (30 + (w - 60) * 0.24 + fitEase).toFixed(1);
  const shoulder = (17 + (h - 165) * 0.05 + bodyAdj * 0.4).toFixed(1);
  const sleeve = (23.5 + (h - 165) * 0.11).toFixed(1);

  const handleSave = (e) => {
    e.preventDefault();
    const saved = saveFitProfile({
      name: name.trim() || 'Fit Smart Profile',
      preferredFit,
      collar: collarSize,
      chest,
      waist,
      shoulder,
      sleeve
    });
    onSelectProfile(saved);
    onClose();
  };

  return (
    <div style={{ position: 'fixed', inset: 0, background: 'rgba(17,17,17,0.55)', zIndex: 120, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '16px' }}>
      <div style={{ background: '#FFFFFF', border: '1px solid #E5E5E5', width: '100%', maxWidth: '540px', padding: '28px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px', borderBottom: '1px solid #E5E5E5', paddingBottom: '12px' }}>
          <h3 className="font-serif" style={{ margin: 0, fontSize: '1.5rem' }}>Fit Smart Sizing Wizard</h3>
          <button type="button" onClick={onClose} style={{ background: 'none', border: 'none', fontSize: '1.4rem', cursor: 'pointer' }}>&times;</button>
        </div>

        <form onSubmit={handleSave} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
          <div>
            <label className="uppercase-tracked" style={{ display: 'block', fontSize: '0.7rem', color: '#666666', marginBottom: '6px' }}>Profile Name</label>
            <input value={name} onChange={(e) => setName(e.target.value)} required style={{ width: '100%', padding: '10px 12px', border: '1px solid #E5E5E5' }} />
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
            <div>
              <label className="uppercase-tracked" style={{ display: 'block', fontSize: '0.7rem', color: '#666666', marginBottom: '6px' }}>Height (cm)</label>
              <input type="number" value={heightCm} onChange={(e) => setHeightCm(e.target.value)} min="150" max="210" style={{ width: '100%', padding: '10px 12px', border: '1px solid #E5E5E5' }} />
            </div>
            <div>
              <label className="uppercase-tracked" style={{ display: 'block', fontSize: '0.7rem', color: '#666666', marginBottom: '6px' }}>Weight (kg)</label>
              <input type="number" value={weightKg} onChange={(e) => setWeightKg(e.target.value)} min="45" max="140" style={{ width: '100%', padding: '10px 12px', border: '1px solid #E5E5E5' }} />
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
            <div>
              <label className="uppercase-tracked" style={{ display: 'block', fontSize: '0.7rem', color: '#666666', marginBottom: '6px' }}>Body Type</label>
              <select value={bodyType} onChange={(e) => setBodyType(e.target.value)} style={{ width: '100%', padding: '10px 12px', border: '1px solid #E5E5E5', background: '#FFF' }}>
                <option>Lean</option>
                <option>Athletic</option>
                <option>Broad</option>
              </select>
            </div>
            <div>
              <label className="uppercase-tracked" style={{ display: 'block', fontSize: '0.7rem', color: '#666666', marginBottom: '6px' }}>Collar Size (in)</label>
              <select value={collarSize} onChange={(e) => setCollarSize(e.target.value)} style={{ width: '100%', padding: '10px 12px', border: '1px solid #E5E5E5', background: '#FFF' }}>
                {['14.5', '15.0', '15.5', '16.0', '16.5', '17.0', '17.5'].map((c) => <option key={c}>{c}</option>)}
              </select>
            </div>
          </div>

          <div>
            <label className="uppercase-tracked" style={{ display: 'block', fontSize: '0.7rem', color: '#666666', marginBottom: '6px' }}>Preferred Fit</label>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '8px' }}>
              {['Tailored', 'Slim', 'Relaxed'].map((fit) => (
                <button
                  key={fit}
                  type="button"
                  onClick={() => setPreferredFit(fit)}
                  style={{
                    padding: '10px',
                    border: preferredFit === fit ? '1px solid #A68A64' : '1px solid #E5E5E5',
                    background: preferredFit === fit ? '#F6F5F3' : '#FFFFFF',
                    cursor: 'pointer',
                    fontSize: '0.82rem'
                  }}
                >
                  {fit}
                </button>
              ))}
            </div>
          </div>

          <div style={{ background: '#F6F5F3', border: '1px solid #E5E5E5', padding: '14px', fontSize: '0.82rem' }}>
            <div className="uppercase-tracked" style={{ fontSize: '0.68rem', color: '#666666', marginBottom: '6px' }}>Calculated Measurements (Inches)</div>
            <div>Collar: <strong>{collarSize}&Prime;</strong> &middot; Chest: <strong>{chest}&Prime;</strong> &middot; Waist: <strong>{waist}&Prime;</strong> &middot; Shoulder: <strong>{shoulder}&Prime;</strong> &middot; Sleeve: <strong>{sleeve}&Prime;</strong></div>
          </div>

          <button type="submit" className="btn-primary" style={{ width: '100%', marginTop: '6px' }}>
            Save Fit Profile &amp; Apply
          </button>
        </form>
      </div>
    </div>
  );
}
