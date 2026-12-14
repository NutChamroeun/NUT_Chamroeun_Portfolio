import React, { useEffect, useRef, useState } from 'react';
import { NAV_ITEMS } from '../data/portfolioData';

export default function Navbar({ brandName, activeSection, onNavigate, onOpenContact }) {
  const indicatorRef = useRef(null);
  const linksRef = useRef({});
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const updatePill = () => {
      const activeEl = linksRef.current[activeSection];
      const pillEl = indicatorRef.current;
      if (activeEl && pillEl) {
        pillEl.style.left = `${activeEl.offsetLeft}px`;
        pillEl.style.width = `${activeEl.offsetWidth}px`;
      }
    };
    updatePill();
    window.addEventListener('resize', updatePill);
    return () => window.removeEventListener('resize', updatePill);
  }, [activeSection]);

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 840) setMenuOpen(false);
    };
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('resize', onResize);
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('resize', onResize);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, []);

  const handleMobileLinkClick = (e, href) => {
    setMenuOpen(false);
    onNavigate(e, href);
  };

  return (
    <header className="nav-header">
      <nav className="pill-nav" aria-label="Primary Navigation">
        <a
          href="#hero"
          className="nav-brand"
          onClick={(e) => handleMobileLinkClick(e, '#hero')}
        >
          <span className="nav-monogram" aria-hidden="true">
            <img src="./favicon.svg" alt="" className="nav-logo-img" />
          </span>
          <span className="nav-brand-text">{brandName}</span>
        </a>

        <div className="nav-links">
          <span ref={indicatorRef} className="nav-pill-indicator" aria-hidden="true" />
          {NAV_ITEMS.map((item) => (
            <a
              key={item.id}
              ref={(el) => { linksRef.current[item.id] = el; }}
              href={`#${item.id}`}
              className={`nav-link${activeSection === item.id ? ' active' : ''}`}
              onClick={(e) => onNavigate(e, `#${item.id}`)}
            >
              {item.label}
            </a>
          ))}
        </div>

        <div className="nav-actions">
          <button
            type="button"
            className="nav-cta magnetic"
            onClick={() => {
              setMenuOpen(false);
              onOpenContact();
            }}
          >
            Contact
          </button>

          <button
            type="button"
            className={`nav-menu-btn${menuOpen ? ' open' : ''}`}
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-drawer"
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            <span className="nav-menu-bar" />
            <span className="nav-menu-bar" />
            <span className="nav-menu-bar" />
          </button>
        </div>
      </nav>

      <div
        id="mobile-nav-drawer"
        className={`mobile-nav-drawer${menuOpen ? ' open' : ''}`}
        aria-hidden={!menuOpen}
      >
        <div className="mobile-nav-grid">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className={`mobile-nav-link${activeSection === item.id ? ' active' : ''}`}
              tabIndex={menuOpen ? 0 : -1}
              onClick={(e) => handleMobileLinkClick(e, `#${item.id}`)}
            >
              {item.label}
            </a>
          ))}
        </div>
      </div>
    </header>
  );
}
