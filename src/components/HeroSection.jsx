import React from 'react';
import PortraitStage from './PortraitStage';

export default function HeroSection({ onNavigate, onOpenContact }) {
  return (
    <section id="hero" className="hero-section">
      <div className="container">
        <div className="hero-grid">
          <div className="hero-left">
            <div className="hero-eyebrow-row hero-stagger hero-stagger-1">
              <span className="hero-eyebrow-line" aria-hidden="true" />
              <span>ITE · RUPP YEAR 2 · PHNOM PENH</span>
            </div>

            <div className="name-wrapper">
              <h1 className="hero-name">
                <span className="name-line-mask">
                  <span className="name-line">NUT</span>
                </span>
                <span className="name-line-mask">
                  <span className="name-line">
                    CHAMROEUN<span className="hero-name-dot" aria-hidden="true">.</span>
                  </span>
                </span>
              </h1>
            </div>

            <p className="hero-tagline hero-stagger hero-stagger-2">
              Currently working as a Backend Developer at{' '}
              <a
                href="https://www.lurnlurn.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="hero-inline-link"
              >
                LurnLurn.com
              </a>{' '}
              while studying Information Technology Engineering at the Royal University of Phnom Penh (RUPP, Year 2)—building scalable Backend APIs with Spring Boot &amp; Laravel and cross-platform Flutter Mobile Apps.
            </p>

            <div className="hero-spec-strip hero-stagger hero-stagger-3">
              <div className="hero-spec-item">
                <span className="hero-spec-label">CURRENTLY</span>
                <a
                  href="https://www.lurnlurn.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hero-spec-value hero-spec-link"
                >
                  Backend @ LurnLurn ↗
                </a>
              </div>
              <div className="hero-spec-divider" aria-hidden="true" />
              <div className="hero-spec-item">
                <span className="hero-spec-label">EDUCATION</span>
                <span className="hero-spec-value">ITE · RUPP (Year 2)</span>
              </div>
              <div className="hero-spec-divider" aria-hidden="true" />
              <div className="hero-spec-item">
                <span className="hero-spec-label">STACK</span>
                <span className="hero-spec-value">Spring Boot · Laravel · Flutter</span>
              </div>
            </div>

            <div className="hero-cta-row hero-stagger hero-stagger-4">
              <a
                href="#projects"
                className="btn-pill-dark magnetic"
                onClick={(e) => onNavigate(e, '#projects')}
              >
                <span>View Projects</span>
                <span aria-hidden="true">→</span>
              </a>

              <button
                type="button"
                className="btn-pill-outline magnetic"
                onClick={onOpenContact}
              >
                Get in Touch
              </button>

              <span className="hero-cta-divider" aria-hidden="true" />

              <div className="social-icons">
                <a
                  href="https://github.com/NutChamroeun"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="icon-pill magnetic"
                  aria-label="GitHub"
                  title="GitHub"
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
                  </svg>
                </a>
                <a
                  href="https://t.me/Nutchamroeun07"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="icon-pill magnetic"
                  aria-label="Telegram @Nutchamroeun07"
                  title="Telegram @Nutchamroeun07"
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M22 2L11 13" />
                    <path d="M22 2L15 22L11 13L2 9L22 2Z" />
                  </svg>
                </a>
                <a
                  href="https://facebook.com/share/1DqfrrH8pw?mibextid=wwXIfr"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="icon-pill magnetic"
                  aria-label="Facebook"
                  title="Facebook"
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                  </svg>
                </a>
                <a
                  href="mailto:chamroeunnut7@gmail.com"
                  className="icon-pill magnetic"
                  aria-label="Email chamroeunnut7@gmail.com"
                  title="Email chamroeunnut7@gmail.com"
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                    <polyline points="22,6 12,13 2,6" />
                  </svg>
                </a>
              </div>
            </div>
          </div>

          <PortraitStage />
        </div>
      </div>
    </section>
  );
}
