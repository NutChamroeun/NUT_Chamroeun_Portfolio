import React, { useEffect, useRef, useState } from 'react';

export default function BentoBar({ onNavigate }) {
  const [counts, setCounts] = useState({ projects: 0, ventures: 0, stacks: 0 });
  const statsCardRef = useRef(null);

  useEffect(() => {
    const el = statsCardRef.current;
    const runCountUps = () => {
      const duration = 900;
      const start = performance.now();
      const step = (now) => {
        const p = Math.min(1, (now - start) / duration);
        const eased = 1 - Math.pow(1 - p, 3);
        setCounts({
          projects: Math.round(eased * 10),
          ventures: Math.round(eased * 1),
          stacks: Math.round(eased * 3),
        });
        if (p < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    };

    if (el && 'IntersectionObserver' in window) {
      const obs = new IntersectionObserver(
        (entries) => {
          if (entries[0] && entries[0].isIntersecting) {
            runCountUps();
            obs.disconnect();
          }
        },
        { threshold: 0.25 }
      );
      obs.observe(el);
      return () => obs.disconnect();
    } else {
      runCountUps();
    }
  }, []);

  return (
    <section className="bento-section">
      <div className="container">
        <div className="bento-grid">
          {/* 01 · CURRENTLY */}
          <div className="ed-card bento-card reveal">
            <div>
              <div className="bento-head">
                <span className="bento-label bento-label-live">
                  <span className="bento-live-dot" aria-hidden="true" />
                  CURRENTLY
                </span>
                <span className="bento-idx">01</span>
              </div>
              <div className="bento-title">
                <a
                  href="https://www.lurnlurn.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bento-title-link"
                >
                  <span>Backend Dev @ LurnLurn</span>
                  <span className="bento-ext-arrow" aria-hidden="true">↗</span>
                </a>
              </div>
              <p className="bento-desc">
                Building production backend APIs while pursuing Year 2 ITE at RUPP.
              </p>
            </div>

            <div className="bento-chip-row">
              <span className="bento-mini-chip">Spring Boot</span>
              <span className="bento-mini-chip">Laravel</span>
              <span className="bento-mini-chip">Flutter</span>
            </div>
          </div>

          {/* 02 · AT A GLANCE */}
          <div className="ed-card bento-card reveal" ref={statsCardRef}>
            <div>
              <div className="bento-head">
                <span className="bento-label">AT A GLANCE</span>
                <span className="bento-idx">02</span>
              </div>
              <div className="stats-row">
                <div className="stat-cell">
                  <div className="stat-num">{counts.projects}+</div>
                  <div className="stat-caption">Projects</div>
                </div>
                <div className="stat-cell">
                  <div className="stat-num">{counts.ventures}</div>
                  <div className="stat-caption">Venture</div>
                </div>
                <div className="stat-cell">
                  <div className="stat-num">{counts.stacks}</div>
                  <div className="stat-caption">Stacks</div>
                </div>
              </div>
            </div>

            <div className="bento-foot-meta">
              <span>ITE · RUPP Year 2</span>
              <span>Phnom Penh, KH</span>
            </div>
          </div>

          {/* 03 · FEATURED FOCUS */}
          <div className="ed-card bento-card bento-cta-card reveal">
            <div>
              <div className="bento-head">
                <span className="bento-label">FEATURED FOCUS</span>
                <span className="bento-idx">03</span>
              </div>
              <p className="bento-desc">
                Explore 10+ Spring Boot &amp; Laravel backend systems and Flutter mobile apps.
              </p>
            </div>
            <a
              href="#projects"
              className="btn-primary magnetic"
              onClick={(e) => onNavigate(e, '#projects')}
            >
              <span>VIEW PROJECTS</span>
              <span aria-hidden="true">→</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
