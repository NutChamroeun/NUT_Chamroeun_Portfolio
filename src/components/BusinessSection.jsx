import React from 'react';
import { VENTURES } from '../data/portfolioData';

export default function BusinessSection({ onSpotlightMove }) {
  const venture = VENTURES[0];
  if (!venture) return null;

  return (
    <section id="business" className="section-pad" style={{ paddingTop: '20px' }}>
      <div className="container">
        <div className="section-head reveal">
          <div style={{ flex: 1, minWidth: '240px' }}>
            <span className="eyebrow">CO-FOUNDED VENTURE</span>
            <span className="heading-mask">
              <h2 className="section-title">BUSINESS</h2>
            </span>
            <div className="section-hairline" />
          </div>
          <p className="section-sub">
            Helping Cambodian businesses and creators launch fast, modern websites with clean engineering.
          </p>
        </div>

        <div
          className="ed-card bracket-box spotlight-card venture-featured-card reveal"
          onPointerMove={onSpotlightMove}
        >
          <div className="venture-featured-left">
            <div className="venture-meta-row">
              <span className="pill-tag">{venture.badge}</span>
              <span className="venture-role-tag">{venture.role}</span>
            </div>

            <div className="venture-title-block">
              <h3 className="venture-title">
                {venture.name}
                {venture.khmerName && (
                  <span className="venture-khmer">{venture.khmerName}</span>
                )}
              </h3>
            </div>

            <p className="venture-desc">{venture.desc}</p>

            {venture.url && (
              <div style={{ marginTop: '8px' }}>
                <a
                  href={venture.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-pill-dark magnetic"
                >
                  <span>Visit LurnLurn.com</span>
                  <span aria-hidden="true">↗</span>
                </a>
              </div>
            )}
          </div>

          {venture.highlights && (
            <div className="venture-highlights">
              {venture.highlights.map((item, idx) => (
                <div key={item.title} className="venture-highlight-item">
                  <span className="venture-highlight-num">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <div>
                    <div className="venture-highlight-title">{item.title}</div>
                    <p className="venture-highlight-detail">{item.detail}</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
