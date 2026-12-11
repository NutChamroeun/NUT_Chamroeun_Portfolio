import React, { useEffect, useRef, useState } from 'react';
import { SPARK_POINTS } from '../data/portfolioData';

export default function BentoBar({ onNavigate }) {
  const [sparkState, setSparkState] = useState({
    x: 196,
    y: 14,
    label: 'API Uptime: 99.9%',
  });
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

  const handleSparkMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const ratio = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
    const svgX = 4 + ratio * 232;

    let seg = SPARK_POINTS[0];
    let next = SPARK_POINTS[SPARK_POINTS.length - 1];
    for (let i = 0; i < SPARK_POINTS.length - 1; i++) {
      if (svgX >= SPARK_POINTS[i].x && svgX <= SPARK_POINTS[i + 1].x) {
        seg = SPARK_POINTS[i];
        next = SPARK_POINTS[i + 1];
        break;
      }
    }
    const t = next.x === seg.x ? 0 : (svgX - seg.x) / (next.x - seg.x);
    const svgY = seg.y + (next.y - seg.y) * t;
    const nearest = t < 0.5 ? seg : next;

    setSparkState({
      x: Number(svgX.toFixed(1)),
      y: Number(svgY.toFixed(1)),
      label: nearest.label,
    });
  };

  const handleSparkLeave = () => {
    setSparkState({ x: 196, y: 14, label: 'API Uptime: 99.9%' });
  };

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

          {/* 02 · LATEST PROJECT */}
          <div className="ed-card bento-card reveal">
            <div>
              <div className="bento-head">
                <span className="bento-label">LATEST PROJECT</span>
                <span className="bento-idx">02</span>
              </div>
              <div className="bento-title-row">
                <div className="bento-title" style={{ marginBottom: 0 }}>LurnLurn Platform</div>
                <span className="bento-metric-pill">LIVE</span>
              </div>
            </div>

            <div
              className="sparkline-wrap"
              onPointerMove={handleSparkMove}
              onPointerLeave={handleSparkLeave}
            >
              <span className="spark-tooltip">{sparkState.label}</span>
              <svg width="100%" height="58" viewBox="0 0 240 58" fill="none" preserveAspectRatio="none">
                <defs>
                  <linearGradient id="sparkFill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#D97706" stopOpacity="0.22" />
                    <stop offset="100%" stopColor="#D97706" stopOpacity="0" />
                  </linearGradient>
                </defs>
                <line x1="4" y1="54" x2="236" y2="54" stroke="#E2E8F0" strokeWidth="1" strokeDasharray="3 4" />
                <path
                  d="M4 46 L42 36 L80 40 L118 22 L156 26 L196 12 L236 16 L236 54 L4 54 Z"
                  fill="url(#sparkFill)"
                />
                <path
                  className="spark-path"
                  d="M4 46 L42 36 L80 40 L118 22 L156 26 L196 12 L236 16"
                  stroke="#D97706"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <line
                  x1={sparkState.x}
                  y1="6"
                  x2={sparkState.x}
                  y2="54"
                  stroke="#D97706"
                  strokeOpacity="0.38"
                  strokeDasharray="2 2"
                  strokeWidth="1"
                />
                <circle cx={sparkState.x} cy={Math.max(8, sparkState.y - 2)} r="6.5" fill="#F59E0B" fillOpacity="0.22" />
                <circle cx={sparkState.x} cy={Math.max(8, sparkState.y - 2)} r="3.4" fill="#EA580C" stroke="#FFFFFF" strokeWidth="1.2" />
              </svg>
            </div>
          </div>

          {/* 03 · AT A GLANCE */}
          <div className="ed-card bento-card reveal" ref={statsCardRef}>
            <div>
              <div className="bento-head">
                <span className="bento-label">AT A GLANCE</span>
                <span className="bento-idx">03</span>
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

          {/* 04 · FEATURED FOCUS */}
          <div className="ed-card bento-card bento-cta-card reveal">
            <div>
              <div className="bento-head">
                <span className="bento-label">FEATURED FOCUS</span>
                <span className="bento-idx">04</span>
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
