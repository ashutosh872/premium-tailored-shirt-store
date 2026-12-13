import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useBespokeStore } from '../store/useBespokeStore';

export default function CheckoutPage() {
  const { cart, placeOrder } = useBespokeStore();
  const navigate = useNavigate();

  const [name, setName] = useState('Aarav Sharma');
  const [email, setEmail] = useState('aarav@example.com');
  const [phone, setPhone] = useState('+91 98200 11223');
  const [address, setAddress] = useState('14 Marine Drive, Mumbai 400020');
  const [payment, setPayment] = useState('Razorpay (Test Mode)');

  const total = cart.reduce((sum, i) => sum + i.price, 0);

  if (cart.length === 0) {
    return (
      <div className="container" style={{ padding: '72px 24px', textAlign: 'center' }}>
        <h1 className="font-serif">Your Bag is Empty</h1>
        <Link to="/collections/shirts" className="btn-primary">Explore Custom Shirts</Link>
      </div>
    );
  }

  const handlePlace = (e) => {
    e.preventDefault();
    placeOrder({ name, email, phone, address, payment });
    navigate('/account?tab=orders');
  };

  return (
    <div className="container" style={{ padding: '48px 24px 80px', display: 'grid', gridTemplateColumns: '1fr 400px', gap: '40px', alignItems: 'start' }}>
      <form onSubmit={handlePlace} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
        <h1 className="font-serif" style={{ fontSize: '2.2rem', margin: 0 }}>Checkout</h1>

        <div>
          <label className="uppercase-tracked" style={{ display: 'block', fontSize: '0.7rem', color: '#666666', marginBottom: '6px' }}>Full Name</label>
          <input value={name} onChange={(e) => setName(e.target.value)} required style={{ width: '100%', padding: '12px', border: '1px solid #E5E5E5' }} />
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
          <div>
            <label className="uppercase-tracked" style={{ display: 'block', fontSize: '0.7rem', color: '#666666', marginBottom: '6px' }}>Email</label>
            <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required style={{ width: '100%', padding: '12px', border: '1px solid #E5E5E5' }} />
          </div>
          <div>
            <label className="uppercase-tracked" style={{ display: 'block', fontSize: '0.7rem', color: '#666666', marginBottom: '6px' }}>Phone</label>
            <input value={phone} onChange={(e) => setPhone(e.target.value)} required style={{ width: '100%', padding: '12px', border: '1px solid #E5E5E5' }} />
          </div>
        </div>
        <div>
          <label className="uppercase-tracked" style={{ display: 'block', fontSize: '0.7rem', color: '#666666', marginBottom: '6px' }}>Shipping Address</label>
          <textarea rows={2} value={address} onChange={(e) => setAddress(e.target.value)} required style={{ width: '100%', padding: '12px', border: '1px solid #E5E5E5' }} />
        </div>

        <div>
          <div className="uppercase-tracked" style={{ fontSize: '0.7rem', color: '#666666', marginBottom: '8px' }}>Payment Method</div>
          {['Razorpay (Test Mode)', 'Cash on Delivery (COD)'].map((pm) => (
            <label key={pm} style={{ display: 'flex', alignItems: 'center', gap: '10px', padding: '12px', border: '1px solid #E5E5E5', marginBottom: '8px', cursor: 'pointer' }}>
              <input type="radio" checked={payment === pm} onChange={() => setPayment(pm)} />
              <span>{pm}</span>
            </label>
          ))}
        </div>

        <button type="submit" className="btn-primary" style={{ width: '100%' }}>
          Place Custom Order &middot; ₹{total.toLocaleString('en-IN')}
        </button>
      </form>

      <aside style={{ background: '#F6F5F3', border: '1px solid #E5E5E5', padding: '24px' }}>
        <div className="uppercase-tracked" style={{ fontSize: '0.75rem', fontWeight: 600, marginBottom: '16px' }}>Order Summary ({cart.length})</div>
        {cart.map((item) => (
          <div key={item.cartId} className="hairline-b" style={{ paddingBottom: '12px', marginBottom: '12px', fontSize: '0.84rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 600 }}>
              <span>{item.name}</span>
              <span>₹{item.price.toLocaleString('en-IN')}</span>
            </div>
            <div style={{ color: '#666666', marginTop: '4px' }}>
              {item.style.collar} Collar &middot; {item.style.cuff} Cuff &middot; {item.style.placket} Placket &middot; {item.style.pocket}
              <br />
              Monogram: {item.monogram?.text || 'None'}
              <br />
              Fit Profile: {item.sizing.label}
            </div>
          </div>
        ))}
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '1.1rem', fontWeight: 600, paddingTop: '8px' }}>
          <span>Total</span>
          <span>₹{total.toLocaleString('en-IN')}</span>
        </div>
      </aside>
    </div>
  );
}
