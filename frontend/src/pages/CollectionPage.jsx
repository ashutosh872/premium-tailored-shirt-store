import React, { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { FABRICS } from '../data/catalog';

const TITLES = {
  shirts: 'Custom Shirts',
  linens: 'Pure Linens',
  formals: 'Formal & Evening',
  all: 'All Shirting Fabrics'
};

export default function CollectionPage() {
  const { slug = 'shirts' } = useParams();
  const [filterOpen, setFilterOpen] = useState(false);
  const [occasion, setOccasion] = useState('All');
  const [color, setColor] = useState('All');
  const [weave, setWeave] = useState('All');
  const [pattern, setPattern] = useState('All');

  const baseList = slug === 'all' ? FABRICS : FABRICS.filter((f) => f.collection === slug || slug === 'shirts');
  const filtered = baseList.filter((f) => {
    if (occasion !== 'All' && f.occasion !== occasion) return false;
    if (color !== 'All' && f.color !== color) return false;
    if (weave !== 'All' && f.weave !== weave) return false;
    if (pattern !== 'All' && f.pattern !== pattern) return false;
    return true;
  });

  const resetFilters = () => {
    setOccasion('All');
    setColor('All');
    setWeave('All');
    setPattern('All');
  };

  return (
    <div className="container" style={{ padding: '40px 24px 72px' }}>
      <div className="hairline-b" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', paddingBottom: '20px', marginBottom: '28px', flexWrap: 'wrap', gap: '16px' }}>
        <div>
          <div className="uppercase-tracked" style={{ fontSize: '0.72rem', color: '#666666', marginBottom: '6px' }}>
            Home / Collections / {TITLES[slug] || 'Fabrics'}
          </div>
          <h1 className="font-serif" style={{ fontSize: '2.2rem', margin: 0 }}>{TITLES[slug] || 'Shirting Collection'}</h1>
        </div>
        <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
          <span style={{ fontSize: '0.82rem', color: '#666666' }}>{filtered.length} Fabrics</span>
          <button type="button" className="btn-outline" style={{ padding: '9px 18px' }} onClick={() => setFilterOpen(true)}>
            Filter
          </button>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '16px' }}>
        {filtered.map((f) => (
          <Link key={f.slug} to={`/customize/${f.slug}`} style={{ border: '1px solid #E5E5E5', display: 'block', background: '#FFFFFF' }}>
            <div style={{ aspectRatio: '3/4', background: '#F6F5F3', overflow: 'hidden' }}>
              <img src={f.image} alt={f.name} style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
            </div>
            <div style={{ padding: '14px' }}>
              <div style={{ fontSize: '0.92rem', fontWeight: 500, marginBottom: '4px' }}>{f.name}</div>
              <div style={{ fontSize: '0.78rem', color: '#666666', marginBottom: '8px' }}>
                {f.weave} &middot; {f.threadCount} &middot; {f.gsm}
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontSize: '0.9rem', fontWeight: 500 }}>₹{f.price.toLocaleString('en-IN')}</span>
                <span style={{ width: '14px', height: '14px', background: f.colorHex, border: '1px solid #E5E5E5', display: 'inline-block' }} />
              </div>
            </div>
          </Link>
        ))}
      </div>

      {/* Filter Drawer */}
      {filterOpen && (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(17,17,17,0.45)', zIndex: 100, display: 'flex', justifyContent: 'flex-end' }}>
          <div style={{ width: '360px', maxWidth: '90vw', background: '#FFFFFF', height: '100%', padding: '24px', borderLeft: '1px solid #E5E5E5', display: 'flex', flexDirection: 'column', gap: '18px' }}>
            <div className="hairline-b" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingBottom: '12px' }}>
              <span className="uppercase-tracked" style={{ fontSize: '0.8rem', fontWeight: 600 }}>Filter Fabrics</span>
              <button type="button" onClick={() => setFilterOpen(false)} style={{ background: 'none', border: 'none', fontSize: '1.4rem', cursor: 'pointer' }}>&times;</button>
            </div>

            {[
              ['Occasion', occasion, setOccasion, ['All', 'Formal', 'Business Casual', 'Resort & Casual', 'Evening & Formal']],
              ['Color', color, setColor, ['All', 'White', 'Blue', 'Ivory', 'Navy', 'Grey', 'Green']],
              ['Weave', weave, setWeave, ['All', 'Poplin', 'Oxford', 'Linen', 'Herringbone', 'Twill']],
              ['Pattern', pattern, setPattern, ['All', 'Solid', 'Striped', 'Checked', 'Textured']]
            ].map(([label, val, setter, opts]) => (
              <div key={label}>
                <label className="uppercase-tracked" style={{ display: 'block', fontSize: '0.7rem', color: '#666666', marginBottom: '6px' }}>{label}</label>
                <select value={val} onChange={(e) => setter(e.target.value)} style={{ width: '100%', padding: '10px 12px', border: '1px solid #E5E5E5', background: '#FFF' }}>
                  {opts.map((o) => <option key={o}>{o}</option>)}
                </select>
              </div>
            ))}

            <div style={{ marginTop: 'auto', display: 'flex', gap: '10px' }}>
              <button type="button" className="btn-outline" style={{ flex: 1 }} onClick={resetFilters}>Clear All</button>
              <button type="button" className="btn-primary" style={{ flex: 1 }} onClick={() => setFilterOpen(false)}>Apply</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
