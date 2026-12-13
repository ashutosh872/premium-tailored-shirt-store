import React, { useState } from 'react';
import { useParams } from 'react-router-dom';
import { FABRICS } from '../data/catalog';
import { useBespokeStore } from '../store/useBespokeStore';
import FitSmartModal from '../components/FitSmartModal';

const COLLARS = ['Spread', 'Cutaway', 'Button-Down', 'Bandhgala'];
const CUFFS = ['Single Button', 'French', 'Convertible'];
const PLACKETS = ['Standard', 'French', 'Concealed'];
const POCKETS = ['No Pocket', 'Classic V'];
const MONO_COLORS = [
  { name: 'Navy', hex: '#1E2A3A' },
  { name: 'Charcoal', hex: '#111111' },
  { name: 'Gold', hex: '#A68A64' },
  { name: 'White', hex: '#FFFFFF' }
];

export default function CustomizePage() {
  const { slug } = useParams();
  const fabric = FABRICS.find((f) => f.slug === slug) || FABRICS[0];
  const { fitProfiles, addToCart } = useBespokeStore();

  const [viewMode, setViewMode] = useState('preview'); // 'preview' | 'closeup'
  const [step, setStep] = useState(1); // 1: Style, 2: Monogram, 3: Fit & Size

  const [collar, setCollar] = useState('Spread');
  const [cuff, setCuff] = useState('Single Button');
  const [placket, setPlacket] = useState('Standard');
  const [pocket, setPocket] = useState('No Pocket');

  const [monoText, setMonoText] = useState('');
  const [monoPlace, setMonoPlace] = useState('Cuff');
  const [monoColor, setMonoColor] = useState('#1E2A3A');

  const [sizing, setSizing] = useState(null); // { mode, label }
  const [quizOpen, setQuizOpen] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const price =
    fabric.price +
    (collar === 'Cutaway' ? 150 : 0) +
    (cuff === 'French' ? 300 : 0) +
    (monoText.trim() ? 250 : 0);

  const handleAdd = () => {
    if (!sizing) {
      setStep(3);
      setErrorMsg('Please select a Standard Size, Saved Fit Profile, or complete the Fit Smart Quiz before adding to bag.');
      return;
    }
    setErrorMsg('');
    addToCart({
      slug: fabric.slug,
      name: fabric.name,
      price,
      style: { collar, cuff, placket, pocket },
      monogram: { text: monoText.trim(), placement: monoPlace, color: monoColor },
      sizing
    });
  };

  return (
    <div style={{ display: 'grid', gridTemplateColumns: '60% 40%', minHeight: 'calc(100vh - 96px)' }}>
      {/* Left 60% Sticky Visual Preview */}
      <div style={{ position: 'sticky', top: '64px', height: 'calc(100vh - 64px)', background: '#F6F5F3', borderRight: '1px solid #E5E5E5', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', padding: '24px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ fontSize: '0.78rem', color: '#666666' }}>
            {fabric.weave} &middot; {fabric.threadCount} &middot; {fabric.gsm}
          </div>
          <div style={{ display: 'flex', border: '1px solid #E5E5E5', background: '#FFFFFF' }}>
            <button
              type="button"
              onClick={() => setViewMode('preview')}
              style={{
                padding: '8px 14px',
                border: 'none',
                background: viewMode === 'preview' ? '#111111' : '#FFFFFF',
                color: viewMode === 'preview' ? '#FFFFFF' : '#111111',
                fontSize: '0.72rem',
                textTransform: 'uppercase',
                letterSpacing: '0.1em',
                cursor: 'pointer'
              }}
            >
              Shirt Preview
            </button>
            <button
              type="button"
              onClick={() => setViewMode('closeup')}
              style={{
                padding: '8px 14px',
                border: 'none',
                background: viewMode === 'closeup' ? '#111111' : '#FFFFFF',
                color: viewMode === 'closeup' ? '#FFFFFF' : '#111111',
                fontSize: '0.72rem',
                textTransform: 'uppercase',
                letterSpacing: '0.1em',
                cursor: 'pointer'
              }}
            >
              Fabric Weave Close-up
            </button>
          </div>
        </div>

        {/* Live Layered Shirt Preview */}
        <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative' }}>
          {viewMode === 'closeup' ? (
            <img src={fabric.closeup} alt={fabric.name} style={{ maxHeight: '72%', maxWidth: '80%', objectFit: 'cover', border: '1px solid #E5E5E5' }} />
          ) : (
            <div style={{ width: '340px', maxWidth: '90%', background: '#FFFFFF', border: '1px solid #E5E5E5', padding: '28px', textAlign: 'center' }}>
              <svg viewBox="0 0 220 260" style={{ width: '100%', height: '280px' }}>
                {/* Shirt Torso */}
                <path d="M50 45 L85 30 L135 30 L170 45 L195 110 L170 120 L165 240 L55 240 L50 120 L25 110 Z" fill={fabric.colorHex} stroke="#111111" strokeWidth="1.5" />
                {/* Placket */}
                {placket === 'Standard' && <rect x="104" y="55" width="12" height="185" fill={fabric.colorHex} stroke="#111111" strokeWidth="1" />}
                {placket === 'French' && <line x1="110" y1="55" x2="110" y2="240" stroke="#111111" strokeWidth="1" strokeDasharray="3 3" />}
                {placket === 'Concealed' && <rect x="105" y="55" width="10" height="185" fill={fabric.colorHex} stroke="#666666" strokeWidth="0.6" />}
                {/* Collar */}
                {collar === 'Bandhgala' ? (
                  <rect x="88" y="24" width="44" height="16" fill={fabric.colorHex} stroke="#111111" strokeWidth="1.5" />
                ) : collar === 'Cutaway' ? (
                  <path d="M85 30 L62 56 L110 48 L158 56 L135 30 Z" fill={fabric.colorHex} stroke="#111111" strokeWidth="1.5" />
                ) : (
                  <path d="M85 30 L74 62 L110 48 L146 62 L135 30 Z" fill={fabric.colorHex} stroke="#111111" strokeWidth="1.5" />
                )}
                {/* Pocket */}
                {pocket === 'Classic V' && (
                  <path d="M128 96 L154 96 L154 126 L141 134 L128 126 Z" fill={fabric.colorHex} stroke="#111111" strokeWidth="1.2" />
                )}
                {/* Monogram */}
                {monoText.trim() && (
                  <text
                    x={monoPlace === 'Pocket' ? 141 : monoPlace === 'Placket' ? 110 : 42}
                    y={monoPlace === 'Pocket' ? 116 : monoPlace === 'Placket' ? 180 : 114}
                    textAnchor="middle"
                    fontSize="9"
                    fontWeight="600"
                    fill={monoColor}
                  >
                    {monoText.trim()}
                  </text>
                )}
              </svg>
              <div style={{ fontSize: '0.78rem', color: '#666666', marginTop: '8px' }}>
                {collar} Collar &middot; {cuff} Cuff &middot; {placket} Placket &middot; {pocket}
              </div>
            </div>
          )}
        </div>

        <div style={{ fontSize: '0.82rem', color: '#666666' }}>{fabric.description}</div>
      </div>

      {/* Right 40% Scrollable Stepper */}
      <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', background: '#FFFFFF' }}>
        <div style={{ padding: '32px 28px 120px' }}>
          <div className="uppercase-tracked" style={{ fontSize: '0.7rem', color: '#A68A64', marginBottom: '6px' }}>Custom Made Shirt</div>
          <h1 className="font-serif" style={{ fontSize: '2rem', margin: '0 0 20px' }}>{fabric.name}</h1>

          {/* Stepper Tabs */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', border: '1px solid #E5E5E5', marginBottom: '28px' }}>
            {[
              [1, '1. Style'],
              [2, '2. Monogram'],
              [3, '3. Fit & Size']
            ].map(([idx, label]) => (
              <button
                key={idx}
                type="button"
                onClick={() => setStep(idx)}
                style={{
                  padding: '12px 8px',
                  border: 'none',
                  borderRight: idx < 3 ? '1px solid #E5E5E5' : 'none',
                  background: step === idx ? '#111111' : '#FFFFFF',
                  color: step === idx ? '#FFFFFF' : '#111111',
                  fontSize: '0.72rem',
                  textTransform: 'uppercase',
                  letterSpacing: '0.1em',
                  cursor: 'pointer'
                }}
              >
                {label}
              </button>
            ))}
          </div>

          {step === 1 && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
              {[
                ['Collar', COLLARS, collar, setCollar],
                ['Cuff', CUFFS, cuff, setCuff],
                ['Placket', PLACKETS, placket, setPlacket],
                ['Pocket', POCKETS, pocket, setPocket]
              ].map(([title, opts, current, setter]) => (
                <div key={title}>
                  <div className="uppercase-tracked" style={{ fontSize: '0.72rem', color: '#666666', marginBottom: '10px' }}>{title}</div>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '10px' }}>
                    {opts.map((opt) => (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => setter(opt)}
                        style={{
                          padding: '12px',
                          border: current === opt ? '1px solid #A68A64' : '1px solid #E5E5E5',
                          background: current === opt ? '#F6F5F3' : '#FFFFFF',
                          textAlign: 'left',
                          fontSize: '0.85rem',
                          cursor: 'pointer'
                        }}
                      >
                        {opt}
                        {opt === 'Cutaway' && <span style={{ color: '#666666', fontSize: '0.75rem' }}> (+₹150)</span>}
                        {opt === 'French' && title === 'Cuff' && <span style={{ color: '#666666', fontSize: '0.75rem' }}> (+₹300)</span>}
                      </button>
                    ))}
                  </div>
                </div>
              ))}
              <button type="button" className="btn-outline" onClick={() => setStep(2)}>Next: Monogram &rarr;</button>
            </div>
          )}

          {step === 2 && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              <div>
                <label className="uppercase-tracked" style={{ display: 'block', fontSize: '0.72rem', color: '#666666', marginBottom: '8px' }}>
                  Initials (Max 4 chars, +₹250)
                </label>
                <input
                  type="text"
                  maxLength={4}
                  value={monoText}
                  onChange={(e) => setMonoText(e.target.value.toUpperCase())}
                  placeholder="e.g. A.S"
                  style={{ width: '100%', padding: '12px', border: '1px solid #E5E5E5' }}
                />
              </div>
              <div>
                <div className="uppercase-tracked" style={{ fontSize: '0.72rem', color: '#666666', marginBottom: '8px' }}>Placement</div>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '10px' }}>
                  {['Cuff', 'Pocket', 'Placket'].map((pl) => (
                    <button
                      key={pl}
                      type="button"
                      onClick={() => setMonoPlace(pl)}
                      style={{
                        padding: '10px',
                        border: monoPlace === pl ? '1px solid #A68A64' : '1px solid #E5E5E5',
                        background: monoPlace === pl ? '#F6F5F3' : '#FFFFFF',
                        cursor: 'pointer',
                        fontSize: '0.84rem'
                      }}
                    >
                      {pl}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <div className="uppercase-tracked" style={{ fontSize: '0.72rem', color: '#666666', marginBottom: '8px' }}>Thread Color</div>
                <div style={{ display: 'flex', gap: '12px' }}>
                  {MONO_COLORS.map((c) => (
                    <button
                      key={c.name}
                      type="button"
                      title={c.name}
                      onClick={() => setMonoColor(c.hex)}
                      style={{
                        width: '32px',
                        height: '32px',
                        background: c.hex,
                        border: monoColor === c.hex ? '2px solid #A68A64' : '1px solid #E5E5E5',
                        cursor: 'pointer'
                      }}
                    />
                  ))}
                </div>
              </div>
              <button type="button" className="btn-outline" onClick={() => setStep(3)}>Next: Fit &amp; Size &rarr;</button>
            </div>
          )}

          {step === 3 && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              {errorMsg && (
                <div style={{ border: '1px solid #A68A64', background: '#F6F5F3', padding: '12px', fontSize: '0.84rem' }}>
                  {errorMsg}
                </div>
              )}

              <div>
                <div className="uppercase-tracked" style={{ fontSize: '0.72rem', color: '#666666', marginBottom: '8px' }}>Saved Fit Profiles</div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  {fitProfiles.map((p) => {
                    const label = `${p.name} (Collar ${p.collar}", Chest ${p.chest}")`;
                    const active = sizing?.label === label;
                    return (
                      <button
                        key={p.id}
                        type="button"
                        onClick={() => {
                          setSizing({ mode: 'Saved Fit Profile', label });
                          setErrorMsg('');
                        }}
                        style={{
                          padding: '12px',
                          border: active ? '1px solid #A68A64' : '1px solid #E5E5E5',
                          background: active ? '#F6F5F3' : '#FFFFFF',
                          textAlign: 'left',
                          cursor: 'pointer',
                          fontSize: '0.85rem'
                        }}
                      >
                        <strong>{p.name}</strong> &middot; {p.preferredFit} Fit (Collar {p.collar}&Prime;, Chest {p.chest}&Prime;)
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <button type="button" className="btn-outline" style={{ width: '100%' }} onClick={() => setQuizOpen(true)}>
                  Launch Fit Smart Quiz
                </button>
              </div>

              <div>
                <div className="uppercase-tracked" style={{ fontSize: '0.72rem', color: '#666666', marginBottom: '8px' }}>Or Standard Size</div>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: '8px' }}>
                  {['S (38)', 'M (40)', 'L (42)', 'XL (44)', 'XXL (46)'].map((sz) => {
                    const active = sizing?.label === sz;
                    return (
                      <button
                        key={sz}
                        type="button"
                        onClick={() => {
                          setSizing({ mode: 'Standard Size', label: sz });
                          setErrorMsg('');
                        }}
                        style={{
                          padding: '10px 4px',
                          border: active ? '1px solid #A68A64' : '1px solid #E5E5E5',
                          background: active ? '#F6F5F3' : '#FFFFFF',
                          fontSize: '0.78rem',
                          cursor: 'pointer'
                        }}
                      >
                        {sz}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Fixed Bottom Bar */}
        <div
          className="hairline-t"
          style={{
            position: 'sticky',
            bottom: 0,
            background: '#FFFFFF',
            padding: '18px 28px',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: '16px'
          }}
        >
          <div>
            <div style={{ fontSize: '0.75rem', color: '#666666' }}>Total (Incl. taxes)</div>
            <div style={{ fontSize: '1.25rem', fontWeight: 600 }}>₹{price.toLocaleString('en-IN')}</div>
          </div>
          <button type="button" className="btn-primary" onClick={handleAdd}>
            Add Custom Shirt to Bag
          </button>
        </div>
      </div>

      <FitSmartModal
        open={quizOpen}
        onClose={() => setQuizOpen(false)}
        onSelectProfile={(prof) => {
          setSizing({ mode: 'Fit Smart Profile', label: `${prof.name} (Collar ${prof.collar}", Chest ${prof.chest}")` });
          setErrorMsg('');
        }}
      />
    </div>
  );
}
