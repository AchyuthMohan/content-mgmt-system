import React, { useState } from 'react';

export default function SearchForm({ onSearch }) {
  const [origin, setOrigin] = useState('Bengaluru');
  const [destination, setDestination] = useState('Goa');
  const [date, setDate] = useState('2025-12-20');

  function submit(e) {
    e.preventDefault();
    onSearch({ origin, destination, date });
  }

  return (
    <form className="hf-search" onSubmit={submit} id="search">
      <div className="hf-row">
        <label>
          From
          <input value={origin} onChange={e => setOrigin(e.target.value)} />
        </label>
        <label>
          To
          <input value={destination} onChange={e => setDestination(e.target.value)} />
        </label>
        <label>
          Date
          <input type="date" value={date} onChange={e => setDate(e.target.value)} />
        </label>
        <button className="hf-btn" type="submit">Search</button>
      </div>
    </form>
  );
}
