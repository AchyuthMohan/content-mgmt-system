import React from 'react';

function Tag({ t }) {
  return <span className="hf-tag">{t}</span>;
}

function ResultCard({ item, onBook }) {
  return (
    <div className="hf-card">
      <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
        <div className="hf-thumb">{item.type === 'flight' ? '✈️' : item.type === 'hotel' ? '🏨' : '🎒'}</div>
        <div>
          <strong>{item.title}</strong>
          <div className="hf-meta">{item.sub}</div>
          <div style={{ marginTop: 8 }}>
            {(item.tags || []).map(tag => <Tag key={tag} t={tag} />)}
          </div>
        </div>
      </div>
      <div className="hf-right">
        <div className="hf-price">{item.price}</div>
        <button className="hf-btn ghost" onClick={() => onBook(item)}>Book</button>
      </div>
    </div>
  );
}

export default function ResultsList({ items, onBook }) {
  if (!items || items.length === 0) return <div className="hf-empty">No results — try different dates or change filters.</div>;

  return (
    <div className="hf-results" id="deals">
      {items.map(it => (
        <ResultCard key={it.id} item={it} onBook={onBook} />
      ))}
    </div>
  );
}
