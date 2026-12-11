import React, { useCallback, useEffect, useRef, useState } from 'react';
import introCoverImg from '../assets/intro-cover.jpg';
import introCoverMobileImg from '../assets/intro-cover-mobile.jpg';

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

export default function IntroCurtain({ lifted, hidden, onContinue }) {
  const [progress, setProgress] = useState(0);
  const [dragX, setDragX] = useState(0);
  const [maxDrag, setMaxDrag] = useState(220);
  const [isDragging, setIsDragging] = useState(false);
  const [unlocked, setUnlocked] = useState(false);

  const trackRef = useRef(null);
  const thumbRef = useRef(null);
  const dragStateRef = useRef({
    active: false,
    pointerId: null,
    startX: 0,
    startDragX: 0,
    moved: false,
  });

  const measureMaxDrag = useCallback(() => {
    const track = trackRef.current;
    const thumb = thumbRef.current;
    if (!track || !thumb) return 220;
    const padding = 5;
    const max = Math.max(40, track.clientWidth - thumb.offsetWidth - padding * 2);
    setMaxDrag(max);
    return max;
  }, []);

  useEffect(() => {
    if (hidden) return;
    measureMaxDrag();
    window.addEventListener('resize', measureMaxDrag);
    return () => window.removeEventListener('resize', measureMaxDrag);
  }, [hidden, measureMaxDrag]);

  useEffect(() => {
    if (hidden) return;
    let rafId = 0;
    const start = performance.now();
    const duration = 1100;

    const tick = (now) => {
      const elapsed = now - start;
      const t = Math.min(1, elapsed / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      setProgress(Math.round(eased * 100));
      if (t < 1) {
        rafId = requestAnimationFrame(tick);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [hidden]);

  const completeUnlock = useCallback(
    (clientX, clientY) => {
      if (unlocked) return;
      const max = measureMaxDrag();
      setUnlocked(true);
      setIsDragging(false);
      setDragX(max);

      const rect = thumbRef.current && thumbRef.current.getBoundingClientRect();
      const cx =
        typeof clientX === 'number' && clientX > 0
          ? clientX
          : rect
            ? rect.left + rect.width / 2
            : window.innerWidth / 2;
      const cy =
        typeof clientY === 'number' && clientY > 0
          ? clientY
          : rect
            ? rect.top + rect.height / 2
            : window.innerHeight * 0.84;

      setTimeout(() => {
        onContinue({ clientX: cx, clientY: cy });
      }, 220);
    },
    [unlocked, measureMaxDrag, onContinue]
  );

  useEffect(() => {
    if (hidden || lifted) return;
    const onKeyDown = (e) => {
      if (e.key === 'Enter' || e.key === ' ' || e.key === 'ArrowRight') {
        e.preventDefault();
        completeUnlock();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [hidden, lifted, completeUnlock]);

  const handlePointerDown = (e) => {
    if (unlocked || lifted) return;
    const max = measureMaxDrag();
    dragStateRef.current = {
      active: true,
      pointerId: e.pointerId,
      startX: e.clientX,
      startDragX: dragX,
      moved: false,
      max,
    };
    setIsDragging(true);
    if (e.currentTarget.setPointerCapture) {
      e.currentTarget.setPointerCapture(e.pointerId);
    }
  };

  const handlePointerMove = (e) => {
    const st = dragStateRef.current;
    if (!st.active || unlocked) return;
    const dx = e.clientX - st.startX;
    if (Math.abs(dx) > 4) st.moved = true;
    const nextX = Math.max(0, Math.min(st.max, st.startDragX + dx));
    setDragX(nextX);

    if (nextX / st.max >= 0.92) {
      st.active = false;
      completeUnlock(e.clientX, e.clientY);
    }
  };

  const handlePointerEnd = (e) => {
    const st = dragStateRef.current;
    if (!st.active) return;
    st.active = false;
    setIsDragging(false);

    if (unlocked) return;

    const ratio = st.max > 0 ? dragX / st.max : 0;
    if (!st.moved || ratio >= 0.72) {
      // Either swiped past threshold OR tapped cleanly — glide to right & enter
      completeUnlock(e.clientX, e.clientY);
    } else {
      // Released early — spring back smoothly
      setDragX(0);
    }
  };

  if (hidden) return null;

  const isReady = progress >= 100;
  const swipeRatio = maxDrag > 0 ? Math.max(0, Math.min(1, dragX / maxDrag)) : 0;
  const statusText = unlocked
    ? 'ENTERING STUDIO'
    : progress < 45
      ? 'INITIALIZING ARCHITECTURE'
      : progress < 95
        ? 'CALIBRATING MOTION ENGINE'
        : 'READY TO EXPLORE';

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

      {/* Full-bleed editorial cover artwork seamlessly blended over the motion */}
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

      {/* Bottom editorial loader & swipe-to-continue dock */}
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

        <div
          ref={trackRef}
          className={`intro-swipe-track${isReady ? ' is-ready' : ''}${isDragging ? ' is-dragging' : ''}${unlocked ? ' is-unlocked' : ''}${swipeRatio >= 0.68 ? ' is-near' : ''}`}
          role="slider"
          tabIndex={0}
          aria-label="Slide right to continue"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={Math.round(swipeRatio * 100)}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerEnd}
          onPointerCancel={handlePointerEnd}
        >
          {/* Subtle architectural tick track */}
          <div className="intro-swipe-ticks" aria-hidden="true" />

          {/* Glowing fill trail behind thumb */}
          <div
            className="intro-swipe-fill"
            style={{ width: `${dragX + 52}px` }}
            aria-hidden="true"
          />

          {/* Shimmering prompt text */}
          <span
            className="intro-swipe-label"
            style={{ opacity: unlocked ? 0 : Math.max(0, 1 - swipeRatio * 1.65) }}
          >
            Swipe to enter
          </span>

          {/* Right-side target lock zone with animated chevrons */}
          <span
            className="intro-swipe-target"
            style={{ opacity: unlocked ? 0 : 1 }}
            aria-hidden="true"
          >
            <span className="intro-swipe-chevrons">
              <span className="intro-chev c1">›</span>
              <span className="intro-chev c2">›</span>
              <span className="intro-chev c3">›</span>
            </span>
          </span>

          {/* Sculpted draggable thumb knob */}
          <div
            ref={thumbRef}
            className="intro-swipe-thumb"
            style={{ transform: `translate3d(${dragX.toFixed(1)}px, 0, 0)` }}
          >
            <span className="intro-swipe-thumb-ring" aria-hidden="true" />
            {unlocked ? (
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="20 6 9 17 4 12" />
              </svg>
            ) : (
              <svg className="intro-thumb-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round">
                <line x1="5" y1="12" x2="19" y2="12" />
                <polyline points="13 6 19 12 13 18" />
              </svg>
            )}
          </div>
        </div>
      </div>

      <div className="intro-bottom-edge" aria-hidden="true" />
    </div>
  );
}
