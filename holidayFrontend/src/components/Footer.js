import React from 'react';

export default function Footer() {
  return (
    <footer className="hf-footer">
      <div className="hf-container">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <strong>Holiday</strong>
            <div className="hf-meta">Small demo travel booking UI • No payments</div>
          </div>
          <div className="hf-meta">© {new Date().getFullYear()} Holiday — Built with React</div>
        </div>
      </div>
    </footer>
  );
}
