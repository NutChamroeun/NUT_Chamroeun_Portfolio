import React from 'react';

export default function Footer({ brandName, onNavigate, onOpenContact }) {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <div>
          © 2026 <strong style={{ color: 'var(--text-primary)' }}>{brandName}</strong> · Phnom Penh, Cambodia
        </div>
        <div style={{ display: 'flex', gap: '18px' }}>
          <a
            href="#hero"
            style={{ fontFamily: 'var(--font-mono)', fontSize: '11.5px', color: 'var(--text-secondary)', fontWeight: 600 }}
            onClick={(e) => onNavigate(e, '#hero')}
          >
            BACK TO TOP ↑
          </a>
          <button
            type="button"
            style={{ fontFamily: 'var(--font-mono)', fontSize: '11.5px', color: 'var(--accent)', fontWeight: 700 }}
            onClick={onOpenContact}
          >
            CONTACT
          </button>
        </div>
      </div>
    </footer>
  );
}
