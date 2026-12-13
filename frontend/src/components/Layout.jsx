import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useBespokeStore } from '../store/useBespokeStore';
import { FABRICS } from '../data/catalog';

export default function Layout({ children }) {
  const { cart, bagOpen, setBagOpen, removeFromCart } = useBespokeStore();
  const [megaOpen, setMegaOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState('');
  const navigate = useNavigate();

  const total = cart.reduce((sum, item) => sum + item.price, 0);
  const searchResults = query.trim()
    ? FABRICS.filter((f) => f.name.toLowerCase().includes(query.toLowerCase()) || f.weave.toLowerCase().includes(query.toLowerCase()))
    : [];

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', background: '#FFFFFF' }}>
      {/* Top Announcement Bar */}
      <Link
        to="/book-appointment"
        style={{
          display: 'block',
          background: '#111111',
          color: '#FFFFFF',
          textAlign: 'center',
          padding: '8px 16px',
          fontSize: '0.72rem',
          letterSpacing: '0.12em',
          textTransform: 'uppercase'
        }}
      >
        Complimentary Shipping &amp; Free 30-Day Alterations &middot; Book a Stylist
      </Link>

      {/* Sticky Header */}
      <header
        className="hairline-b"
        style={{ position: 'sticky', top: 0, zIndex: 50, background: '#FFFFFF', height: '64px' }}
        onMouseLeave={() => setMegaOpen(false)}
      >
        <div
          className="container"
          style={{ height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '24px' }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '32px' }}>
            <Link to="/" style={{ fontSize: '1.05rem', fontWeight: 600, letterSpacing: '0.16em', textTransform: 'uppercase' }}>
              AURELIA BESPOKE
            </Link>
            <nav style={{ display: 'flex', gap: '24px', fontSize: '0.75rem', letterSpacing: '0.12em', textTransform: 'uppercase' }}>
              <Link to="/collections/shirts" onMouseEnter={() => setMegaOpen(true)}>Shirts</Link>
              <Link to="/customize/giza-cotton-crisp-white">Customise</Link>
              <Link to="/collections/all" onMouseEnter={() => setMegaOpen(true)}>Fabrics</Link>
              <Link to="/book-appointment">Book a Stylist</Link>
            </nav>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '20px', fontSize: '0.75rem', letterSpacing: '0.1em', textTransform: 'uppercase' }}>
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 0, fontSize: 'inherit', letterSpacing: 'inherit', textTransform: 'inherit' }}
            >
              Search
            </button>
            <Link to="/account?tab=orders">Account</Link>
            <button
              type="button"
              onClick={() => setBagOpen(true)}
              style={{ background: 'none', border: '1px solid #E5E5E5', padding: '7px 14px', cursor: 'pointer', fontSize: 'inherit', letterSpacing: 'inherit', textTransform: 'inherit' }}
            >
              Bag ({cart.length})
            </button>
          </div>
        </div>

        {/* Mega Menu */}
        {megaOpen && (
          <div
            className="hairline-b"
            style={{ position: 'absolute', left: 0, right: 0, top: '64px', background: '#FFFFFF', padding: '28px 0', zIndex: 49 }}
          >
            <div className="container" style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '24px' }}>
              <div>
                <div className="uppercase-tracked" style={{ fontSize: '0.72rem', color: '#666666', marginBottom: '12px' }}>By Collection</div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', fontSize: '0.9rem' }}>
                  <Link to="/collections/shirts" onClick={() => setMegaOpen(false)}>All Custom Shirts</Link>
                  <Link to="/collections/linens" onClick={() => setMegaOpen(false)}>Pure Linens</Link>
                  <Link to="/collections/formals" onClick={() => setMegaOpen(false)}>Formal &amp; Evening</Link>
                </div>
              </div>
              <div>
                <div className="uppercase-tracked" style={{ fontSize: '0.72rem', color: '#666666', marginBottom: '12px' }}>Signature Mills</div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', fontSize: '0.9rem' }}>
                  <Link to="/customize/giza-cotton-crisp-white" onClick={() => setMegaOpen(false)}>Egyptian Giza Cotton</Link>
                  <Link to="/customize/sky-blue-royal-oxford" onClick={() => setMegaOpen(false)}>Everyday Royal Oxford</Link>
                  <Link to="/customize/midnight-navy-herringbone" onClick={() => setMegaOpen(false)}>Signature Herringbone</Link>
                </div>
              </div>
              <div>
                <div className="uppercase-tracked" style={{ fontSize: '0.72rem', color: '#666666', marginBottom: '12px' }}>Tailoring Services</div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', fontSize: '0.9rem' }}>
                  <Link to="/book-appointment" onClick={() => setMegaOpen(false)}>Book a Store Visit</Link>
                  <Link to="/book-appointment" onClick={() => setMegaOpen(false)}>Book a Home Stylist</Link>
                  <Link to="/account?tab=profiles" onClick={() => setMegaOpen(false)}>Saved Fit Profiles</Link>
                </div>
              </div>
              <div style={{ background: '#F6F5F3', padding: '20px', border: '1px solid #E5E5E5' }}>
                <div className="uppercase-tracked" style={{ fontSize: '0.7rem', color: '#A68A64', marginBottom: '6px' }}>Made to Measure</div>
                <div className="font-serif" style={{ fontSize: '1.25rem', marginBottom: '10px' }}>100% Fit Guarantee</div>
                <Link to="/collections/shirts" className="btn-outline" style={{ padding: '8px 16px' }} onClick={() => setMegaOpen(false)}>
                  Start Customising
                </Link>
              </div>
            </div>
          </div>
        )}
      </header>

      {/* Search Drawer */}
      {searchOpen && (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(17,17,17,0.45)', zIndex: 100 }}>
          <div style={{ background: '#FFFFFF', padding: '28px 24px', borderBottom: '1px solid #E5E5E5' }}>
            <div className="container">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
                <span className="uppercase-tracked" style={{ fontSize: '0.75rem', color: '#666666' }}>Search Fabrics &amp; Weaves</span>
                <button type="button" onClick={() => setSearchOpen(false)} style={{ background: 'none', border: 'none', fontSize: '1.4rem', cursor: 'pointer' }}>&times;</button>
              </div>
              <input
                type="text"
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search Giza cotton, linen, oxford, herringbone..."
                style={{ width: '100%', padding: '14px 16px', border: '1px solid #E5E5E5', fontSize: '0.95rem' }}
              />
              {searchResults.length > 0 && (
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '16px', marginTop: '20px' }}>
                  {searchResults.map((f) => (
                    <Link
                      key={f.slug}
                      to={`/customize/${f.slug}`}
                      onClick={() => setSearchOpen(false)}
                      style={{ border: '1px solid #E5E5E5', padding: '12px', display: 'block' }}
                    >
                      <div style={{ fontSize: '0.9rem', fontWeight: 500 }}>{f.name}</div>
                      <div style={{ fontSize: '0.8rem', color: '#666666' }}>{f.weave} &middot; ₹{f.price.toLocaleString('en-IN')}</div>
                    </Link>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Slide-over Bag Drawer */}
      {bagOpen && (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(17,17,17,0.45)', zIndex: 100, display: 'flex', justifyContent: 'flex-end' }}>
          <div style={{ width: '400px', maxWidth: '92vw', background: '#FFFFFF', height: '100%', display: 'flex', flexDirection: 'column', borderLeft: '1px solid #E5E5E5' }}>
            <div className="hairline-b" style={{ padding: '20px 24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span className="uppercase-tracked" style={{ fontSize: '0.8rem', fontWeight: 600 }}>Your Bag ({cart.length})</span>
              <button type="button" onClick={() => setBagOpen(false)} style={{ background: 'none', border: 'none', fontSize: '1.5rem', cursor: 'pointer' }}>&times;</button>
            </div>
            <div style={{ flex: 1, overflowY: 'auto', padding: '20px 24px' }}>
              {cart.length === 0 ? (
                <p style={{ color: '#666666', fontSize: '0.9rem' }}>Your bespoke bag is empty.</p>
              ) : (
                cart.map((item) => (
                  <div key={item.cartId} className="hairline-b" style={{ paddingBottom: '16px', marginBottom: '16px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px' }}>
                      <strong style={{ fontSize: '0.95rem' }}>{item.name}</strong>
                      <span>₹{item.price.toLocaleString('en-IN')}</span>
                    </div>
                    <div style={{ fontSize: '0.8rem', color: '#666666', lineHeight: 1.5 }}>
                      {item.style.collar} Collar &middot; {item.style.cuff} Cuff &middot; {item.style.placket} Placket &middot; {item.style.pocket}
                      <br />
                      {item.monogram?.text ? `Monogram: ${item.monogram.text} (${item.monogram.placement})` : 'No Monogram'}
                      <br />
                      Sizing: {item.sizing.label}
                    </div>
                    <button
                      type="button"
                      onClick={() => removeFromCart(item.cartId)}
                      style={{ marginTop: '8px', background: 'none', border: 'none', padding: 0, fontSize: '0.75rem', color: '#666666', textDecoration: 'underline', cursor: 'pointer' }}
                    >
                      Remove
                    </button>
                  </div>
                ))
              )}
            </div>
            {cart.length > 0 && (
              <div className="hairline-t" style={{ padding: '20px 24px', background: '#F6F5F3' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '14px', fontWeight: 600 }}>
                  <span>Estimated Total</span>
                  <span>₹{total.toLocaleString('en-IN')}</span>
                </div>
                <button
                  type="button"
                  className="btn-primary"
                  style={{ width: '100%' }}
                  onClick={() => {
                    setBagOpen(false);
                    navigate('/checkout');
                  }}
                >
                  Proceed to Checkout
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      <main style={{ flex: 1 }}>{children}</main>

      {/* Editorial Footer */}
      <footer style={{ background: '#111111', color: '#FFFFFF', padding: '64px 0 32px', borderTop: '1px solid #E5E5E5' }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '36px', marginBottom: '48px' }}>
            <div>
              <div style={{ fontSize: '1rem', fontWeight: 600, letterSpacing: '0.16em', marginBottom: '12px' }}>AURELIA BESPOKE</div>
              <p style={{ fontSize: '0.85rem', color: '#AAAAAA', margin: 0 }}>
                Custom-made shirts cut to your exact measurements from Egyptian Giza cotton, European linen, and Japanese oxford weaves.
              </p>
            </div>
            <div>
              <div className="uppercase-tracked" style={{ fontSize: '0.72rem', color: '#A68A64', marginBottom: '14px' }}>Collections</div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', fontSize: '0.85rem', color: '#E5E5E5' }}>
                <Link to="/collections/shirts">Custom Shirts</Link>
                <Link to="/collections/linens">Pure Linens</Link>
                <Link to="/collections/formals">Formal &amp; Evening</Link>
                <Link to="/collections/all">All Fabrics</Link>
              </div>
            </div>
            <div>
              <div className="uppercase-tracked" style={{ fontSize: '0.72rem', color: '#A68A64', marginBottom: '14px' }}>Client Care</div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', fontSize: '0.85rem', color: '#E5E5E5' }}>
                <Link to="/book-appointment">Book a Stylist</Link>
                <Link to="/account?tab=orders">Track Order</Link>
                <Link to="/account?tab=profiles">Fit Guide &amp; Profiles</Link>
                <Link to="/account?tab=appointments">My Appointments</Link>
              </div>
            </div>
            <div>
              <div className="uppercase-tracked" style={{ fontSize: '0.72rem', color: '#A68A64', marginBottom: '14px' }}>Our Guarantee</div>
              <p style={{ fontSize: '0.85rem', color: '#AAAAAA', margin: 0 }}>
                Complimentary shipping across India, 30-day free alterations, and a 100% Fit Guarantee on every custom order.
              </p>
            </div>
          </div>
          <div style={{ borderTop: '1px solid #2A2A2A', paddingTop: '20px', display: 'flex', justifyContent: 'space-between', fontSize: '0.78rem', color: '#888888' }}>
            <span>&copy; 2026 Aurelia Bespoke. All rights reserved.</span>
            <span>Razorpay Test Mode &middot; Shiprocket Ready</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
