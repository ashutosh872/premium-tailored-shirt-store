import React from 'react';
import { Link } from 'react-router-dom';

const CURATED_COLLECTIONS = [
  {
    title: 'Egyptian Cotton',
    subtitle: '120/2 Ply Giza Poplin',
    slug: 'shirts',
    image: 'https://images.unsplash.com/photo-1620012253295-c15cc3e65df4?auto=format&fit=crop&w=800&q=80'
  },
  {
    title: 'Pure Linens',
    subtitle: 'European Flax Weaves',
    slug: 'linens',
    image: 'https://images.unsplash.com/photo-1589310243389-96a5483213a8?auto=format&fit=crop&w=800&q=80'
  },
  {
    title: 'Everyday Oxfords',
    subtitle: 'Textured Basketweave',
    slug: 'shirts',
    image: 'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&w=800&q=80'
  },
  {
    title: 'Signature Herringbone',
    subtitle: 'Evening & Formal Twills',
    slug: 'formals',
    image: 'https://images.unsplash.com/photo-1603252109303-2751441dd157?auto=format&fit=crop&w=800&q=80'
  }
];

export default function HomePage() {
  return (
    <div>
      {/* Full-bleed Editorial Hero */}
      <section
        style={{
          position: 'relative',
          minHeight: '560px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          textAlign: 'center',
          color: '#FFFFFF',
          backgroundImage: 'linear-gradient(rgba(17,17,17,0.48), rgba(17,17,17,0.52)), url("https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?auto=format&fit=crop&w=1600&q=80")',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          padding: '64px 24px'
        }}
      >
        <div style={{ maxWidth: '760px' }}>
          <div className="uppercase-tracked" style={{ fontSize: '0.75rem', color: '#E5E5E5', marginBottom: '14px' }}>
            The Custom Shirt Makers
          </div>
          <h1 className="font-serif" style={{ fontSize: 'clamp(2.5rem, 5vw, 4rem)', margin: '0 0 18px', lineHeight: 1.08, color: '#FFFFFF' }}>
            A Shirt Made Only For You
          </h1>
          <p style={{ fontSize: '1rem', color: '#F6F5F3', margin: '0 0 32px' }}>
            Tailored to your exact measurements from extra-long staple Egyptian Giza cotton, pure European linen, and Japanese oxford weaves.
          </p>
          <div style={{ display: 'flex', gap: '16px', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link to="/collections/shirts" className="btn-primary" style={{ background: '#FFFFFF', color: '#111111', borderColor: '#FFFFFF' }}>
              Customise a Shirt
            </Link>
            <Link to="/book-appointment" className="btn-outline" style={{ borderColor: '#FFFFFF', color: '#FFFFFF' }}>
              Book a Home Visit
            </Link>
          </div>
        </div>
      </section>

      {/* How Custom Works 3-Step Strip */}
      <section className="hairline-b" style={{ background: '#F6F5F3', padding: '48px 0' }}>
        <div className="container" style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '24px' }}>
          <div style={{ background: '#FFFFFF', border: '1px solid #E5E5E5', padding: '28px' }}>
            <div className="uppercase-tracked" style={{ fontSize: '0.7rem', color: '#A68A64', marginBottom: '8px' }}>01. Choose Your Fabric</div>
            <h3 className="font-serif" style={{ fontSize: '1.4rem', margin: '0 0 8px' }}>Milled for Longevity</h3>
            <p style={{ fontSize: '0.88rem', color: '#666666', margin: 0 }}>Filter by weave, thread count, GSM weight, and occasion across our curated mills.</p>
          </div>
          <div style={{ background: '#FFFFFF', border: '1px solid #E5E5E5', padding: '28px' }}>
            <div className="uppercase-tracked" style={{ fontSize: '0.7rem', color: '#A68A64', marginBottom: '8px' }}>02. Customise Every Detail</div>
            <h3 className="font-serif" style={{ fontSize: '1.4rem', margin: '0 0 8px' }}>Collar, Cuff &amp; Monogram</h3>
            <p style={{ fontSize: '0.88rem', color: '#666666', margin: 0 }}>Preview your collar, cuff, placket, pocket, and custom monogram in real time.</p>
          </div>
          <div style={{ background: '#FFFFFF', border: '1px solid #E5E5E5', padding: '28px' }}>
            <div className="uppercase-tracked" style={{ fontSize: '0.7rem', color: '#A68A64', marginBottom: '8px' }}>03. Fit Smart Sizing</div>
            <h3 className="font-serif" style={{ fontSize: '1.4rem', margin: '0 0 8px' }}>Precision Without Tape</h3>
            <p style={{ fontSize: '0.88rem', color: '#666666', margin: 0 }}>Save your Fit Smart profile in 30 seconds or book a master stylist visit.</p>
          </div>
        </div>
      </section>

      {/* Curated Fabric Collections */}
      <section style={{ padding: '64px 0' }}>
        <div className="container">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '28px' }}>
            <div>
              <div className="uppercase-tracked" style={{ fontSize: '0.72rem', color: '#666666', marginBottom: '6px' }}>Curated Mills</div>
              <h2 className="font-serif" style={{ fontSize: '2.1rem', margin: 0 }}>Fabric Collections</h2>
            </div>
            <Link to="/collections/all" className="uppercase-tracked" style={{ fontSize: '0.75rem', borderBottom: '1px solid #111111', paddingBottom: '3px' }}>
              View All Fabrics
            </Link>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '16px' }}>
            {CURATED_COLLECTIONS.map((col) => (
              <Link key={col.title} to={`/collections/${col.slug}`} style={{ border: '1px solid #E5E5E5', display: 'block', background: '#FFFFFF' }}>
                <div style={{ aspectRatio: '3/4', overflow: 'hidden', background: '#F6F5F3' }}>
                  <img src={col.image} alt={col.title} style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
                </div>
                <div style={{ padding: '16px' }}>
                  <div className="font-serif" style={{ fontSize: '1.25rem', marginBottom: '4px' }}>{col.title}</div>
                  <div style={{ fontSize: '0.82rem', color: '#666666' }}>{col.subtitle}</div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Omnichannel Split Banner */}
      <section className="hairline-t hairline-b" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', minHeight: '440px' }}>
        <div style={{ background: '#F6F5F3', display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: '56px 48px' }}>
          <div className="uppercase-tracked" style={{ fontSize: '0.72rem', color: '#A68A64', marginBottom: '10px' }}>Omnichannel Tailoring</div>
          <h2 className="font-serif" style={{ fontSize: '2.2rem', margin: '0 0 14px' }}>Visit Our Stores or Book a Home Stylist</h2>
          <p style={{ fontSize: '0.92rem', color: '#666666', margin: '0 0 28px', maxWidth: '460px' }}>
            Meet a master fitter at our Delhi NCR, Mumbai, or Bengaluru ateliers—or have a stylist bring our fabric books to your home or office.
          </p>
          <div>
            <Link to="/book-appointment" className="btn-primary">
              Book Appointment
            </Link>
          </div>
        </div>
        <div
          style={{
            backgroundImage: 'url("https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=1200&q=80")',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            minHeight: '360px'
          }}
        />
      </section>
    </div>
  );
}
