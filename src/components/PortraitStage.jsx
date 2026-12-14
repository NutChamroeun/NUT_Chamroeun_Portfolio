import React, { useEffect, useRef } from 'react';
import portraitCutoutImg from '../assets/portrait-cutout.png';

export default function PortraitStage() {
  const stageRef = useRef(null);
  const figureRef = useRef(null);
  const backOrbitRef = useRef(null);
  const pedestalRef = useRef(null);
  const floorShadowRef = useRef(null);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;

    const prefersReducedMotion =
      window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isMobileOrLowSpec =
      window.innerWidth < 768 ||
      (window.matchMedia && window.matchMedia('(pointer: coarse)').matches) ||
      (navigator.hardwareConcurrency && navigator.hardwareConcurrency <= 4) ||
      (navigator.deviceMemory && navigator.deviceMemory <= 4);

    // On mobile / low-spec devices, let pure CSS handle lightweight GPU float instead of 60fps JS + drop-shadow repaints
    if (prefersReducedMotion || isMobileOrLowSpec) return;

    let tiltX = 0;
    let tiltY = 0;
    let targetTiltX = 0;
    let targetTiltY = 0;
    let globalTiltX = 0;
    let globalTiltY = 0;
    let hovering = false;
    let motionTime = 0;
    let rafId = 0;

    const onWindowPointerMove = (e) => {
      if (hovering) return;
      const w = window.innerWidth || 1;
      const h = window.innerHeight || 1;
      const gx = e.clientX / w - 0.5;
      const gy = e.clientY / h - 0.5;
      globalTiltY = gx * 16;
      globalTiltX = -gy * 12;
    };

    const onStagePointerMove = (e) => {
      const rect = stage.getBoundingClientRect();
      const nx = (e.clientX - rect.left) / rect.width;
      const ny = (e.clientY - rect.top) / rect.height;
      targetTiltY = (nx - 0.5) * 28;
      targetTiltX = (0.5 - ny) * 22;
      hovering = true;
    };

    const onStagePointerLeave = () => {
      hovering = false;
    };

    function animate() {
      motionTime += 0.022;
      const floatY = Math.sin(motionTime) * 10;
      const idleRotY = Math.sin(motionTime * 0.65) * 5.2;
      const idleRotX = Math.cos(motionTime * 0.5) * 3.1;
      const breathScale = 1 + Math.sin(motionTime * 0.85) * 0.012;

      const desiredX = (hovering ? targetTiltX : globalTiltX) + idleRotX;
      const desiredY = (hovering ? targetTiltY : globalTiltY) + idleRotY;

      tiltX += (desiredX - tiltX) * 0.09;
      tiltY += (desiredY - tiltY) * 0.09;

      const hoverScale = hovering ? 1.04 : 1.0;

      // Live 3D floating figure transform
      stage.style.transform = `translate3d(0, ${floatY.toFixed(2)}px, 0) rotateX(${tiltX.toFixed(2)}deg) rotateY(${tiltY.toFixed(2)}deg) scale(${(hoverScale * breathScale).toFixed(4)})`;

      // Real-time 3D silhouette shadow cast by the transparent cutout
      if (figureRef.current) {
        const shX = (-tiltY * 1.45).toFixed(1);
        const shY = (26 + tiltX * 0.9 - floatY * 0.55).toFixed(1);
        const shBlur = (26 + (hovering ? 10 : 0) - floatY * 0.45).toFixed(1);
        figureRef.current.style.filter = `drop-shadow(${shX}px ${shY}px ${shBlur}px rgba(15, 23, 42, 0.28)) drop-shadow(0 6px 14px rgba(217, 119, 6, 0.08))`;
      }

      // Deep background orbital halo counter-parallax
      if (backOrbitRef.current) {
        backOrbitRef.current.style.transform = `translate3d(${(-tiltY * 1.35).toFixed(1)}px, ${(tiltX * 1.15 - floatY * 0.45).toFixed(1)}px, -72px)`;
      }

      // 3D perspective studio podium & contact shadow directly beneath shoes
      if (pedestalRef.current) {
        const pedShiftX = (-tiltY * 0.9).toFixed(1);
        const pedRotZ = (motionTime * 8).toFixed(1);
        const pedScale = 1 + floatY / 130;
        pedestalRef.current.style.transform = `translate3d(${pedShiftX}px, 0, 0) rotateX(72deg) scale(${pedScale.toFixed(3)})`;
        pedestalRef.current.style.setProperty('--orbit-rot', `${pedRotZ}deg`);
      }

      if (floorShadowRef.current) {
        const shadowScale = 1 + floatY / 90 + (hovering ? -0.05 : 0);
        const shadowOpacity = 0.9 + floatY / 65;
        const shadowShiftX = (-tiltY * 1.15).toFixed(1);
        floorShadowRef.current.style.transform = `translate3d(${shadowShiftX}px, 0, 0) scale(${shadowScale.toFixed(3)})`;
        floorShadowRef.current.style.opacity = Math.max(0.55, Math.min(1, shadowOpacity)).toFixed(2);
      }

      rafId = requestAnimationFrame(animate);
    }

    window.addEventListener('pointermove', onWindowPointerMove, { passive: true });
    stage.addEventListener('pointermove', onStagePointerMove);
    stage.addEventListener('pointerleave', onStagePointerLeave);
    rafId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', onWindowPointerMove);
      stage.removeEventListener('pointermove', onStagePointerMove);
      stage.removeEventListener('pointerleave', onStagePointerLeave);
    };
  }, []);

  return (
    <div className="hero-right">
      <div ref={stageRef} className="portrait-outer-ring portrait-live3d-stage">
        {/* Z = -72px: Subtle Architectural 3D Depth Halo */}
        <div ref={backOrbitRef} className="portrait-depth-back" aria-hidden="true">
          <div className="portrait-depth-halo" />
          <div className="portrait-depth-halo-inner" />
        </div>

        {/* Z = +28px: Frameless Floating Live 3D Cutout Figure */}
        <img
          ref={figureRef}
          src={portraitCutoutImg}
          className="portrait-cutout-img"
          alt="NUT CHAMROEUN Live 3D Portrait"
        />
      </div>

      {/* 3D Foreshortened Architectural Floor Ring & Grounded Shadow (strictly behind shoes) */}
      <div className="portrait-ground-wrap" aria-hidden="true">
        <div ref={pedestalRef} className="portrait-podium-3d">
          <svg className="podium-sigil-svg" viewBox="0 0 260 260" fill="none">
            <circle cx="130" cy="130" r="122" stroke="rgba(217, 119, 6, 0.42)" strokeWidth="1.4" strokeDasharray="5 7" />
            <circle cx="130" cy="130" r="102" stroke="rgba(15, 23, 42, 0.14)" strokeWidth="1.2" />
            <rect x="60" y="60" width="140" height="140" transform="rotate(45 130 130)" stroke="rgba(217, 119, 6, 0.28)" strokeWidth="1" />
            <rect x="60" y="60" width="140" height="140" stroke="rgba(217, 119, 6, 0.22)" strokeWidth="1" />
            <circle cx="130" cy="130" r="66" stroke="rgba(217, 119, 6, 0.35)" strokeWidth="1" strokeDasharray="3 5" />
          </svg>
        </div>
        <div ref={floorShadowRef} className="portrait-floor-shadow" />
      </div>
    </div>
  );
}
