import React, { useEffect, useRef } from 'react';

export default function EldritchCursorCanvas({ shockwaveRef }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const cursorCanvas = canvasRef.current;
    const cCtx = cursorCanvas ? cursorCanvas.getContext('2d') : null;
    if (!cursorCanvas || !cCtx) return;

    const isTouchOrReduced =
      (window.matchMedia && window.matchMedia('(hover: none), (pointer: coarse)').matches) ||
      (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);

    if (isTouchOrReduced) {
      cursorCanvas.style.display = 'none';
      return;
    }

    const isLowSpec =
      (navigator.hardwareConcurrency && navigator.hardwareConcurrency <= 4) ||
      (navigator.deviceMemory && navigator.deviceMemory <= 4);

    let viewW = 0;
    let viewH = 0;
    let rafId = 0;

    const BASE_RADIUS = 28;
    const HOVER_RADIUS = 38;
    const HOLD_RADIUS = 62;
    const MAX_SPARKS = isLowSpec ? 48 : 110;
    const MAX_RIBBON = isLowSpec ? 10 : 18;

    const magic = {
      seen: false,
      charging: false,
      hoveringInteractive: false,
      tx: -200,
      ty: -200,
      x: -200,
      y: -200,
      vx: 0,
      vy: 0,
      radius: 0,
      targetRadius: 0,
      angleOuter: 0,
      angleInner: 0,
      angleTime: 0,
      spinSpeed: 0.032,
      chargeLevel: 0,
      rippleTick: 0,
    };

    const sparks = [];
    const ribbon = [];
    const ripples = [];

    function resizeCursorCanvas() {
      viewW = window.innerWidth;
      viewH = window.innerHeight;
      if (viewW <= 0 || viewH <= 0) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      cursorCanvas.width = Math.floor(viewW * dpr);
      cursorCanvas.height = Math.floor(viewH * dpr);
      cCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function emitSparks(cx, cy, r, count, boost, emeraldChance) {
      if (r < 6) return;
      for (let i = 0; i < count; i++) {
        if (sparks.length >= MAX_SPARKS) break;
        const theta = Math.random() * Math.PI * 2;
        const sx = cx + Math.cos(theta) * (r + (Math.random() - 0.5) * 3);
        const sy = cy + Math.sin(theta) * (r + (Math.random() - 0.5) * 3);
        const tangent = theta + Math.PI / 2 + (Math.random() - 0.5) * 0.3;
        const spd = (1.3 + Math.random() * 2.6) * boost;

        sparks.push({
          x: sx,
          y: sy,
          px: sx,
          py: sy,
          vx: Math.cos(tangent) * spd + magic.vx * 0.14,
          vy: Math.sin(tangent) * spd + magic.vy * 0.14,
          life: 1,
          decay: 0.035 + Math.random() * 0.03,
          width: 0.9 + Math.random() * 1.15,
          hot: Math.random() > 0.45,
          emerald: emeraldChance > 0 && Math.random() < emeraldChance,
        });
      }
    }

    function emitClickShockwave(cx, cy, emerald) {
      ripples.push({ x: cx, y: cy, r: Math.max(16, magic.radius * 0.85), alpha: 0.9, emerald: !!emerald });
      ripples.push({ x: cx, y: cy, r: Math.max(8, magic.radius * 0.45), alpha: 0.72, emerald: false });
      emitSparks(cx, cy, Math.max(magic.radius, 24), 16, 1.55, emerald ? 0.42 : 0.08);
    }

    if (shockwaveRef) {
      shockwaveRef.current = emitClickShockwave;
    }

    function drawEldritchMandala(cx, cy, r, aOuter, aInner, aTime, chargeLevel, stretchAngle, stretchAmt, isHovering) {
      cCtx.save();
      cCtx.translate(cx, cy);

      if (stretchAmt > 0.005) {
        cCtx.rotate(stretchAngle);
        cCtx.scale(1 + stretchAmt, 1 - stretchAmt * 0.52);
        cCtx.rotate(-stretchAngle);
      }

      const aura = cCtx.createRadialGradient(0, 0, Math.max(1, r * 0.65), 0, 0, r * 1.32);
      aura.addColorStop(0, 'rgba(234, 88, 12, 0)');
      aura.addColorStop(0.58, 'rgba(217, 119, 6, 0.16)');
      aura.addColorStop(1, 'rgba(217, 119, 6, 0)');
      cCtx.fillStyle = aura;
      cCtx.beginPath();
      cCtx.arc(0, 0, r * 1.32, 0, Math.PI * 2);
      cCtx.fill();

      cCtx.save();
      cCtx.strokeStyle = 'rgba(154, 52, 18, 0.55)';
      cCtx.lineWidth = isHovering ? 2.6 : 2.1;
      cCtx.beginPath();
      cCtx.arc(0, 0, r, 0, Math.PI * 2);
      cCtx.stroke();

      cCtx.strokeStyle = '#EA580C';
      cCtx.shadowColor = 'rgba(234, 88, 12, 0.65)';
      cCtx.shadowBlur = isHovering ? 12 : 8;
      cCtx.lineWidth = 1.5;
      cCtx.beginPath();
      cCtx.arc(0, 0, r, 0, Math.PI * 2);
      cCtx.stroke();

      cCtx.fillStyle = '#F59E0B';
      cCtx.beginPath();
      cCtx.arc(0, 0, isHovering ? 2.2 : 1.6, 0, Math.PI * 2);
      cCtx.fill();

      cCtx.strokeStyle = '#F59E0B';
      cCtx.lineWidth = 0.95;
      cCtx.beginPath();
      cCtx.arc(0, 0, Math.max(1, r - 1.2), 0, Math.PI * 2);
      cCtx.stroke();
      cCtx.restore();

      cCtx.save();
      cCtx.rotate(aOuter);
      cCtx.strokeStyle = 'rgba(217, 119, 6, 0.78)';
      cCtx.lineWidth = 1.0;
      cCtx.setLineDash([4, 3.5, 1.5, 3.5]);
      cCtx.beginPath();
      cCtx.arc(0, 0, r + 4, 0, Math.PI * 2);
      cCtx.stroke();
      cCtx.setLineDash([]);

      cCtx.strokeStyle = 'rgba(234, 88, 12, 0.85)';
      cCtx.lineWidth = 0.95;
      const ticks = 16;
      for (let i = 0; i < ticks; i++) {
        const a = (i / ticks) * Math.PI * 2;
        const len = i % 2 === 0 ? 4.2 : 2.1;
        cCtx.beginPath();
        cCtx.moveTo(Math.cos(a) * (r + 0.6), Math.sin(a) * (r + 0.6));
        cCtx.lineTo(Math.cos(a) * (r + 0.6 + len), Math.sin(a) * (r + 0.6 + len));
        cCtx.stroke();
      }
      cCtx.restore();

      cCtx.save();
      cCtx.rotate(aInner);
      cCtx.strokeStyle = 'rgba(217, 119, 6, 0.68)';
      cCtx.lineWidth = 0.95;
      const polyR = r * 0.92;
      for (let s = 0; s < 2; s++) {
        const offset = (s * Math.PI) / 4;
        cCtx.beginPath();
        for (let i = 0; i <= 4; i++) {
          const a = offset + (i * Math.PI) / 2;
          const px = Math.cos(a) * polyR;
          const py = Math.sin(a) * polyR;
          if (i === 0) cCtx.moveTo(px, py);
          else cCtx.lineTo(px, py);
        }
        cCtx.stroke();
      }

      cCtx.strokeStyle = 'rgba(234, 88, 12, 0.44)';
      cCtx.lineWidth = 0.8;
      const triR = r * 0.78;
      for (let t = 0; t < 2; t++) {
        const offset = t * Math.PI;
        cCtx.beginPath();
        for (let i = 0; i <= 3; i++) {
          const a = offset + (i * Math.PI * 2) / 3;
          const px = Math.cos(a) * triR;
          const py = Math.sin(a) * triR;
          if (i === 0) cCtx.moveTo(px, py);
          else cCtx.lineTo(px, py);
        }
        cCtx.stroke();
      }
      cCtx.restore();

      if (chargeLevel > 0.04) {
        cCtx.save();
        cCtx.rotate(aTime);
        cCtx.globalAlpha = Math.min(1, chargeLevel * 0.95);
        cCtx.strokeStyle = '#059669';
        cCtx.shadowColor = '#10B981';
        cCtx.shadowBlur = 10;
        cCtx.lineWidth = 1.6;
        cCtx.setLineDash([6, 3.5, 2, 3.5]);
        cCtx.beginPath();
        cCtx.arc(0, 0, r * 0.68, 0, Math.PI * 2);
        cCtx.stroke();
        cCtx.setLineDash([]);

        cCtx.strokeStyle = '#10B981';
        cCtx.lineWidth = 1.05;
        const emR = r * 0.68;
        cCtx.beginPath();
        for (let i = 0; i <= 4; i++) {
          const a = (i * Math.PI) / 2;
          const px = Math.cos(a) * emR;
          const py = Math.sin(a) * emR;
          if (i === 0) cCtx.moveTo(px, py);
          else cCtx.lineTo(px, py);
        }
        cCtx.stroke();
        cCtx.restore();
      }

      cCtx.restore();
    }

    function updateInteractiveHover(target) {
      if (!target || !target.closest) {
        magic.hoveringInteractive = false;
        return;
      }
      magic.hoveringInteractive = Boolean(
        target.closest('a, button, input, textarea, .ed-card, .portrait-outer-ring')
      );
    }

    const onPointerMove = (e) => {
      if (!magic.seen) {
        magic.seen = true;
        magic.x = e.clientX;
        magic.y = e.clientY;
      }
      magic.tx = e.clientX;
      magic.ty = e.clientY;
      updateInteractiveHover(e.target);
      if (!magic.charging) {
        magic.targetRadius = magic.hoveringInteractive ? HOVER_RADIUS : BASE_RADIUS;
      }
    };

    const onPointerDown = (e) => {
      if (!magic.seen) {
        magic.seen = true;
        magic.x = e.clientX;
        magic.y = e.clientY;
      }
      magic.tx = e.clientX;
      magic.ty = e.clientY;
      magic.charging = true;
      magic.targetRadius = HOLD_RADIUS;
      emitClickShockwave(magic.x, magic.y, true);
    };

    const onPointerUp = () => {
      if (magic.charging) {
        magic.charging = false;
        magic.targetRadius = magic.hoveringInteractive ? HOVER_RADIUS : BASE_RADIUS;
      }
    };

    const onPointerLeave = () => {
      magic.charging = false;
      magic.targetRadius = 0;
    };

    const onTouchStart = (e) => {
      if (!e.touches || !e.touches[0]) return;
      const t = e.touches[0];
      magic.seen = true;
      magic.x = magic.tx = t.clientX;
      magic.y = magic.ty = t.clientY;
      magic.charging = true;
      magic.targetRadius = HOLD_RADIUS;
      ripples.push({ x: magic.x, y: magic.y, r: 22, alpha: 0.85, emerald: true });
      emitSparks(magic.x, magic.y, 26, 12, 1.3, 0.35);
    };

    const onTouchMove = (e) => {
      if (!e.touches || !e.touches[0]) return;
      magic.tx = e.touches[0].clientX;
      magic.ty = e.touches[0].clientY;
    };

    const onTouchEnd = () => {
      magic.charging = false;
      magic.targetRadius = 0;
    };

    function animate() {
      if (viewW > 0 && viewH > 0) {
        cCtx.clearRect(0, 0, viewW, viewH);

        if (magic.seen) {
          const stiffness = 0.22;
          const damping = 0.70;
          magic.vx = (magic.vx + (magic.tx - magic.x) * stiffness) * damping;
          magic.vy = (magic.vy + (magic.ty - magic.y) * stiffness) * damping;
          magic.x += magic.vx;
          magic.y += magic.vy;

          const speed = Math.hypot(magic.vx, magic.vy);
          const stretchAngle = Math.atan2(magic.vy, magic.vx);
          const stretchAmt = Math.min(0.16, speed * 0.008);

          const dynamicTarget = magic.charging
            ? HOLD_RADIUS
            : (magic.targetRadius > 0 ? magic.targetRadius + Math.min(6, speed * 0.22) : 0);

          magic.radius += (dynamicTarget - magic.radius) * (magic.charging ? 0.13 : 0.18);

          const targetCharge = magic.charging ? 1 : 0;
          magic.chargeLevel += (targetCharge - magic.chargeLevel) * 0.12;

          const targetSpin = magic.charging ? 0.12 : 0.032 + Math.min(0.04, speed * 0.0025);
          magic.spinSpeed += (targetSpin - magic.spinSpeed) * 0.12;
          magic.angleOuter += magic.spinSpeed;
          magic.angleInner -= magic.spinSpeed * 1.45;
          magic.angleTime += magic.spinSpeed * 2.1;

          if (magic.radius > 4 && speed > 0.6) {
            ribbon.push({ x: magic.x, y: magic.y, life: 1, speed: Math.min(1.6, 0.5 + speed * 0.06) });
            if (ribbon.length > MAX_RIBBON) ribbon.shift();
          }

          if (magic.charging) {
            magic.rippleTick += 1;
            if (magic.rippleTick % 22 === 0) {
              ripples.push({ x: magic.x, y: magic.y, r: magic.radius * 0.85, alpha: 0.72, emerald: true });
            }
          }

          if (magic.radius > 1.5) {
            drawEldritchMandala(
              magic.x,
              magic.y,
              magic.radius,
              magic.angleOuter,
              magic.angleInner,
              magic.angleTime,
              magic.chargeLevel,
              stretchAngle,
              stretchAmt,
              magic.hoveringInteractive
            );

            if (speed > 0.8 || magic.charging || Math.random() < 0.35) {
              emitSparks(
                magic.x,
                magic.y,
                magic.radius,
                magic.charging ? 5 : Math.min(4, 1 + Math.floor(speed * 0.18)),
                magic.charging ? 1.25 : 0.85 + Math.min(0.4, speed * 0.025),
                magic.charging ? 0.34 : 0
              );
            }
          }
        }

        for (let i = ripples.length - 1; i >= 0; i--) {
          const rp = ripples[i];
          rp.r += 2.6;
          rp.alpha -= 0.034;
          if (rp.alpha <= 0) {
            ripples.splice(i, 1);
            continue;
          }
          cCtx.save();
          cCtx.strokeStyle = rp.emerald
            ? `rgba(5, 150, 105, ${(rp.alpha * 0.82).toFixed(3)})`
            : `rgba(234, 88, 12, ${(rp.alpha * 0.75).toFixed(3)})`;
          cCtx.lineWidth = 1.6 * rp.alpha;
          cCtx.beginPath();
          cCtx.arc(rp.x, rp.y, rp.r, 0, Math.PI * 2);
          cCtx.stroke();
          cCtx.restore();
        }

        if (ribbon.length > 2) {
          cCtx.save();
          for (let i = 1; i < ribbon.length; i++) {
            const p0 = ribbon[i - 1];
            const p1 = ribbon[i];
            p0.life -= 0.055;
            const ratio = i / ribbon.length;
            const alpha = Math.max(0, p1.life * ratio * 0.42);
            if (alpha <= 0.01) continue;
            cCtx.beginPath();
            cCtx.moveTo(p0.x, p0.y);
            cCtx.lineTo(p1.x, p1.y);
            cCtx.strokeStyle = `rgba(234, 88, 12, ${alpha.toFixed(3)})`;
            cCtx.lineWidth = Math.max(0.8, ratio * 2.8 * p1.speed);
            cCtx.lineCap = 'round';
            cCtx.stroke();
          }
          cCtx.restore();
          while (ribbon.length && ribbon[0].life <= 0) ribbon.shift();
        }

        cCtx.save();
        for (let i = sparks.length - 1; i >= 0; i--) {
          const s = sparks[i];
          s.px = s.x;
          s.py = s.y;
          s.x += s.vx;
          s.y += s.vy;
          s.vy += 0.055;
          s.vx *= 0.96;
          s.vy *= 0.96;
          s.life -= s.decay;
          if (s.life <= 0) {
            sparks.splice(i, 1);
            continue;
          }
          cCtx.beginPath();
          cCtx.moveTo(s.px, s.py);
          cCtx.lineTo(s.x, s.y);
          if (s.emerald) {
            cCtx.strokeStyle = `rgba(16, 185, 129, ${(s.life * 0.9).toFixed(3)})`;
          } else if (s.hot) {
            cCtx.strokeStyle = `rgba(245, 158, 11, ${(s.life * 0.95).toFixed(3)})`;
          } else {
            cCtx.strokeStyle = `rgba(234, 88, 12, ${(s.life * 0.85).toFixed(3)})`;
          }
          cCtx.lineWidth = s.width * s.life;
          cCtx.lineCap = 'round';
          cCtx.stroke();
        }
        cCtx.restore();
      }
      rafId = requestAnimationFrame(animate);
    }

    resizeCursorCanvas();
    window.addEventListener('resize', resizeCursorCanvas);
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerdown', onPointerDown, { passive: true });
    window.addEventListener('pointerup', onPointerUp, { passive: true });
    document.addEventListener('pointerleave', onPointerLeave);
    window.addEventListener('touchstart', onTouchStart, { passive: true });
    window.addEventListener('touchmove', onTouchMove, { passive: true });
    window.addEventListener('touchend', onTouchEnd, { passive: true });

    rafId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resizeCursorCanvas);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointerup', onPointerUp);
      document.removeEventListener('pointerleave', onPointerLeave);
      window.removeEventListener('touchstart', onTouchStart);
      window.removeEventListener('touchmove', onTouchMove);
      window.removeEventListener('touchend', onTouchEnd);
    };
  }, [shockwaveRef]);

  return <canvas id="eldritchCursorCanvas" ref={canvasRef} />;
}
