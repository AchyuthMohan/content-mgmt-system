import React, { useState } from 'react';

export default function BookingModal({ item, onClose, onConfirm }) {
  const [passengers, setPassengers] = useState(1);
  const [name, setName] = useState('');

  if (!item) return null;

  function confirm() {
    onConfirm(item, { passengers, name });
  }

  return (
    <div className="hf-modal-backdrop" onClick={onClose}>
      <div className="hf-modal" onClick={e => e.stopPropagation()}>
        <h3>Book: {item.title}</h3>
        <p className="hf-meta">{item.sub}</p>

        <div style={{ marginTop: 12 }}>
          <label className="hf-meta" style={{ display: 'block', marginBottom: 6 }}>Lead traveler name</label>
          <input value={name} onChange={e => setName(e.target.value)} placeholder="Full name" style={{ width: '100%', padding: 8, borderRadius: 6, border: '1px solid #ddd' }} />
        </div>

        <div className="hf-row" style={{ marginTop: 12 }}>
          <div>
            <label className="hf-meta">Passengers</label>
            <input type="number" min="1" value={passengers} onChange={e => setPassengers(Number(e.target.value))} style={{ width: 80, padding: 6, borderRadius: 6 }} />
          </div>
          <div style={{ marginLeft: 'auto' }} className="hf-price-large">{item.price}</div>
        </div>

        <div className="hf-actions">
          <button className="hf-btn" onClick={confirm}>Confirm</button>
          <button className="hf-btn ghost" onClick={onClose}>Cancel</button>
        </div>
      </div>
    </div>
  );
}
