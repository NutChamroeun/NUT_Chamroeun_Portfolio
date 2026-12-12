import React, { useEffect, useRef, useState } from 'react';
import introCoverImg from '../assets/intro-cover.png';
import introCoverMobileImg from '../assets/intro-cover-mobile.png';

const INTRO_SPARKS = [
  { left: '14%', size: 3, delay: '0s', dur: '6.2s' },
  { left: '24%', size: 2, delay: '1.4s', dur: '7.4s' },
  { left: '34%', size: 3.5, delay: '2.6s', dur: '5.8s' },
  { left: '46%', size: 2.5, delay: '0.8s', dur: '6.8s' },
  { left: '58%', size: 3, delay: '3.1s', dur: '6.1s' },
  { left: '68%', size: 2, delay: '1.9s', dur: '7.2s' },
  { left: '78%', size: 3.5, delay: '0.4s', dur: '5.9s' },
  { left: '86%', size: 2.5, delay: '2.2s', dur: '6.6s' },
];

const COUNTDOWN_MS = 3000;

export default function IntroCurtain({ lifted, hidden, onContinue }) {
  const [progress, setProgress] = useState(0);
  const [secondsLeft, setSecondsLeft] = useState(3);
  const triggeredRef = useRef(false);

  useEffect(() => {
    if (hidden || lifted) return;
    let rafId = 0;
    const start = performance.now();

    const tick = (now) => {
      if (triggeredRef.current) return;
      const elapsed = now - start;
      const ratio = Math.min(1, elapsed / COUNTDOWN_MS);
      setProgress(Math.round(ratio * 100));

      const remaining = Math.max(0, Math.ceil((COUNTDOWN_MS - elapsed) / 1000));
      setSecondsLeft(remaining);

      if (ratio < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        triggeredRef.current = true;
        onContinue();
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [hidden, lifted, onContinue]);

  useEffect(() => {
    if (hidden || lifted) return;
    const onKeyDown = (e) => {
      if (e.key === 'Enter' || e.key === ' ' || e.key === 'Escape') {
        e.preventDefault();
        if (!triggeredRef.current) {
          triggeredRef.current = true;
          onContinue();
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [hidden, lifted, onContinue]);

  if (hidden) return null;

  const handleSkip = (e) => {
    if (triggeredRef.current) return;
    triggeredRef.current = true;
    onContinue(e);
  };

  const statusText =
    secondsLeft > 0 ? `ENTERING IN ${secondsLeft}S` : 'ENTERING STUDIO';

  return (
    <div
      id="introCurtain"
      className={`intro-curtain${lifted ? ' lift' : ''}`}
      role="dialog"
      aria-modal="true"
      aria-label="NUT CHAMROEUN Portfolio Intro"
    >
      {/* Living Motion Backdrop behind the poster */}
      <div className="intro-backdrop-motion" aria-hidden="true">
        <div className="intro-aura-orb intro-aura-orb-1" />
        <div className="intro-aura-orb intro-aura-orb-2" />
        <div className="intro-light-sweep" />

        <svg className="intro-orbital-svg" viewBox="0 0 600 600" fill="none">
          <g className="intro-orbit-cw">
            <circle
              cx="300"
              cy="300"
              r="268"
              stroke="rgba(15, 23, 42, 0.1)"
              strokeWidth="1"
              strokeDasharray="4 10"
            />
            <circle cx="300" cy="32" r="3.5" fill="#D97706" />
            <circle cx="568" cy="300" r="2.5" fill="#0F172A" opacity="0.35" />
          </g>

          <g className="intro-orbit-ccw">
            <circle
              cx="300"
              cy="300"
              r="210"
              stroke="rgba(217, 119, 6, 0.22)"
              strokeWidth="1"
              strokeDasharray="18 12"
            />
            <rect
              x="166"
              y="166"
              width="268"
              height="268"
              transform="rotate(45 300 300)"
              stroke="rgba(15, 23, 42, 0.08)"
              strokeWidth="0.9"
            />
            <circle cx="300" cy="90" r="3" fill="#0F172A" opacity="0.45" />
            <circle cx="300" cy="510" r="3" fill="#D97706" opacity="0.85" />
          </g>

          <circle
            className="intro-orbit-pulse"
            cx="300"
            cy="300"
            r="142"
            stroke="rgba(217, 119, 6, 0.18)"
            strokeWidth="1"
          />
        </svg>

        <div className="intro-sparks">
          {INTRO_SPARKS.map((s, idx) => (
            <span
              key={idx}
              className="intro-spark-dot"
              style={{
                left: s.left,
                width: `${s.size}px`,
                height: `${s.size}px`,
                animationDelay: s.delay,
                animationDuration: s.dur,
              }}
            />
          ))}
        </div>
      </div>

      {/* True transparent PNG cover artwork */}
      <div className="intro-cover-stage">
        <div className="intro-cover-media">
          <picture className="intro-cover-picture">
            <source media="(max-width: 768px)" srcSet={introCoverMobileImg} />
            <img
              src={introCoverImg}
              alt="NUT CHAMROEUN Portfolio Cover"
              className="intro-cover-img"
            />
          </picture>
        </div>
        <div className="intro-mobile-caption" aria-hidden="true">
          <span>BACKEND &amp; FLUTTER DEVELOPER</span>
          <span className="intro-mobile-dot" />
          <span>RUPP · ITE YEAR 2</span>
        </div>
        <div className="intro-cover-vignette" />
      </div>

      {/* Subtle architectural grid & corner telemetry */}
      <div className="intro-grid-overlay" aria-hidden="true" />

      <div className="intro-corner intro-corner-tl" aria-hidden="true">
        <span className="intro-meta-dot" />
        <span>NC // STUDIO</span>
      </div>
      <div className="intro-corner intro-corner-tr" aria-hidden="true">
        <span>PHNOM PENH · 11.55°N</span>
      </div>
      <div className="intro-corner intro-corner-bl" aria-hidden="true">
        <span>BACKEND &amp; FLUTTER DEV</span>
      </div>
      <div className="intro-corner intro-corner-br" aria-hidden="true">
        <span>EDITION 2026</span>
      </div>

      {/* Portal flash bloom on swap */}
      <div className="intro-portal-flash" aria-hidden="true" />

      {/* Bottom editorial 3s countdown dock */}
      <div className="intro-footer-dock">
        <div className="intro-dock-name">NUT CHAMROEUN</div>

        <div className="intro-loader-block">
          <div className="intro-loader-meta">
            <span className="intro-status">{statusText}</span>
            <span className="intro-percent">{String(progress).padStart(2, '0')}%</span>
          </div>
          <div className="intro-progress-track">
            <div
              className="intro-progress-fill"
              style={{ transform: `scaleX(${progress / 100})` }}
            />
          </div>
        </div>

        <button
          type="button"
          className="intro-countdown-pill"
          onClick={handleSkip}
        >
          <span className="intro-countdown-badge">
            {secondsLeft > 0 ? secondsLeft : '✓'}
          </span>
          <span className="intro-countdown-text">
            {secondsLeft > 0 ? `Starting in ${secondsLeft}s` : 'Entering'}
          </span>
          <span className="intro-countdown-skip">Skip →</span>
        </button>
      </div>

      <div className="intro-bottom-edge" aria-hidden="true" />
    </div>
  );
}
