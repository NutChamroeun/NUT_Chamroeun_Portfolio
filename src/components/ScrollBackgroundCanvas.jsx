import React, { useEffect, useRef } from 'react';

export default function ScrollBackgroundCanvas() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion =
      window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isLowPower =
      window.innerWidth < 768 ||
      (window.matchMedia && window.matchMedia('(pointer: coarse)').matches) ||
      (navigator.hardwareConcurrency && navigator.hardwareConcurrency <= 4) ||
      (navigator.deviceMemory && navigator.deviceMemory <= 4);

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = isLowPower ? 1 : Math.min(window.devicePixelRatio || 1, 1.5);

    let targetScrollY = window.scrollY || 0;
    let smoothScrollY = targetScrollY;
    let scrollVelocity = 0;
    let pointerX = 0;
    let pointerY = 0;
    let smoothPointerX = 0;
    let smoothPointerY = 0;
    let time = 0;
    let rafId = 0;
    let isRunning = false;

    const nodeCount = isLowPower ? 10 : 16;
    const nodes = Array.from({ length: nodeCount }, (_, i) => {
      const seed = (i + 1) * 1.6180339;
      return {
        xRatio: (seed * 0.73) % 1,
        yOffset: ((seed * 3.17) % 1) * 1400,
        depth: 0.14 + (i % 4) * 0.09,
        radius: i % 3 === 0 ? 2.4 : 1.6,
        isAmber: i % 3 === 0,
        phase: i * 0.9,
      };
    });

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = isLowPower || width < 768 ? 1 : Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (!isRunning) renderFrame();
    };

    const scheduleLoop = () => {
      if (isRunning || prefersReducedMotion || document.hidden) return;
      isRunning = true;
      rafId = requestAnimationFrame(renderFrame);
    };

    const onScroll = () => {
      targetScrollY = window.scrollY || 0;
      scheduleLoop();
    };

    const onPointerMove = (e) => {
      if (isLowPower) return;
      pointerX = (e.clientX / (width || 1) - 0.5) * 2;
      pointerY = (e.clientY / (height || 1) - 0.5) * 2;
      scheduleLoop();
    };

    const onVisibilityChange = () => {
      if (document.hidden) {
        cancelAnimationFrame(rafId);
        isRunning = false;
      } else {
        scheduleLoop();
      }
    };

    const drawGridAndCrosshairs = (scrollY, velAbs) => {
      const cell = width < 640 ? 84 : 112;
      const parallaxY = -(scrollY * 0.14) % cell;
      const parallaxX = (-smoothPointerX * 8) % cell;

      ctx.save();
      ctx.strokeStyle = 'rgba(15, 23, 42, 0.038)';
      ctx.lineWidth = 0.85;
      ctx.setLineDash([2, 6]);

      // Vertical hairline grid
      ctx.beginPath();
      for (let x = parallaxX - cell; x <= width + cell; x += cell) {
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
      }
      // Horizontal hairline grid
      for (let y = parallaxY - cell; y <= height + cell; y += cell) {
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
      }
      ctx.stroke();
      ctx.setLineDash([]);

      // Rotating amber crosshairs at staggered intersections
      const crossRot = scrollY * 0.0022;
      const arm = 4.2 + Math.min(velAbs * 0.09, 3.2);
      const alpha = 0.2 + Math.min(velAbs * 0.008, 0.28);

      ctx.strokeStyle = `rgba(217, 119, 6, ${alpha.toFixed(3)})`;
      ctx.lineWidth = 1.05;

      let colIdx = 0;
      for (let x = parallaxX; x <= width + cell; x += cell) {
        let rowIdx = 0;
        for (let y = parallaxY; y <= height + cell; y += cell) {
          if ((colIdx + rowIdx) % 2 === 0) {
            ctx.save();
            ctx.translate(x, y);
            ctx.rotate(crossRot + (colIdx + rowIdx) * 0.15);
            ctx.beginPath();
            ctx.moveTo(-arm, 0);
            ctx.lineTo(arm, 0);
            ctx.moveTo(0, -arm);
            ctx.lineTo(0, arm);
            ctx.stroke();
            ctx.restore();
          }
          rowIdx += 1;
        }
        colIdx += 1;
      }

      ctx.restore();
    };

    const drawTopographicContours = (scrollY, vel) => {
      const waveCount = isLowPower ? 3 : 5;
      const stepX = isLowPower ? 40 : width < 640 ? 28 : 24;
      const clampedVel = Math.max(-36, Math.min(36, vel));

      ctx.save();
      for (let w = 0; w < waveCount; w++) {
        const isAmber = w === 1 || w === 3;
        const baseY = height * (0.16 + w * 0.175);
        const speedFactor = 0.0032 + w * 0.0006;
        const phase = scrollY * speedFactor + time * (0.28 + w * 0.06) + w * 1.45;
        const baseAmp = 18 + w * 4;
        const dynamicAmp = baseAmp + Math.abs(clampedVel) * (0.65 + w * 0.08);
        const freq = 0.0026 + w * 0.00035;

        ctx.beginPath();
        for (let x = -stepX; x <= width + stepX; x += stepX) {
          const y =
            baseY +
            Math.sin(x * freq + phase) * dynamicAmp +
            Math.cos(x * freq * 0.55 - phase * 0.7) * (dynamicAmp * 0.42) +
            clampedVel * 0.45 * Math.sin(x * 0.004 + w);

          if (x === -stepX) {
            ctx.moveTo(x, y);
          } else {
            ctx.lineTo(x, y);
          }
        }

        ctx.strokeStyle = isAmber
          ? `rgba(217, 119, 6, ${(0.075 + Math.min(Math.abs(clampedVel) * 0.0025, 0.09)).toFixed(3)})`
          : `rgba(15, 23, 42, ${(0.045 + Math.min(Math.abs(clampedVel) * 0.0015, 0.045)).toFixed(3)})`;
        ctx.lineWidth = isAmber ? 1.2 : 1;
        ctx.stroke();
      }
      ctx.restore();
    };

    const drawAstrolabeRing = (cx, cy, radius, rotation, isAmberPrimary) => {
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(rotation);

      // Outer dashed orbit
      ctx.beginPath();
      ctx.arc(0, 0, radius, 0, Math.PI * 2);
      ctx.strokeStyle = isAmberPrimary
        ? 'rgba(217, 119, 6, 0.13)'
        : 'rgba(15, 23, 42, 0.065)';
      ctx.lineWidth = 1;
      ctx.setLineDash([5, 9]);
      ctx.stroke();
      ctx.setLineDash([]);

      // Inner solid technical ring
      ctx.beginPath();
      ctx.arc(0, 0, radius * 0.76, 0, Math.PI * 2);
      ctx.strokeStyle = isAmberPrimary
        ? 'rgba(15, 23, 42, 0.055)'
        : 'rgba(217, 119, 6, 0.09)';
      ctx.lineWidth = 0.9;
      ctx.stroke();

      // Inscribed geometric triangle rotating inside
      ctx.beginPath();
      for (let i = 0; i < 3; i++) {
        const a = (i * Math.PI * 2) / 3 - Math.PI / 2;
        const px = Math.cos(a) * radius * 0.76;
        const py = Math.sin(a) * radius * 0.76;
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.closePath();
      ctx.strokeStyle = isAmberPrimary
        ? 'rgba(217, 119, 6, 0.085)'
        : 'rgba(15, 23, 42, 0.045)';
      ctx.lineWidth = 0.85;
      ctx.stroke();

      // Degree ticks around outer orbit
      ctx.strokeStyle = isAmberPrimary
        ? 'rgba(217, 119, 6, 0.22)'
        : 'rgba(15, 23, 42, 0.11)';
      ctx.lineWidth = 1;
      for (let t = 0; t < 12; t++) {
        const angle = (t * Math.PI * 2) / 12;
        const r1 = radius - 4;
        const r2 = radius + (t % 3 === 0 ? 7 : 3);
        ctx.beginPath();
        ctx.moveTo(Math.cos(angle) * r1, Math.sin(angle) * r1);
        ctx.lineTo(Math.cos(angle) * r2, Math.sin(angle) * r2);
        ctx.stroke();
      }

      // Orbiting satellite dot
      const satX = Math.cos(rotation * 1.4) * radius;
      const satY = Math.sin(rotation * 1.4) * radius;
      ctx.beginPath();
      ctx.arc(satX, satY, 3, 0, Math.PI * 2);
      ctx.fillStyle = isAmberPrimary
        ? 'rgba(245, 158, 11, 0.55)'
        : 'rgba(15, 23, 42, 0.25)';
      ctx.fill();

      ctx.restore();
    };

    const drawDepthNodes = (scrollY, vel) => {
      const spanH = height + 240;
      const screenNodes = [];
      const stretchY = Math.max(-22, Math.min(22, vel * 0.85));

      ctx.save();
      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        const rawY = (n.yOffset - scrollY * n.depth) % spanH;
        const y = rawY < -120 ? rawY + spanH : rawY;
        const x =
          n.xRatio * width +
          Math.sin(time * 0.5 + n.phase + scrollY * 0.0012) * 14 -
          smoothPointerX * (16 * n.depth);

        screenNodes.push({ x, y, isAmber: n.isAmber });

        // Velocity streak trail during scroll
        if (Math.abs(stretchY) > 1.2) {
          ctx.beginPath();
          ctx.moveTo(x, y);
          ctx.lineTo(x, y + stretchY * (0.6 + n.depth * 2.2));
          ctx.strokeStyle = n.isAmber
            ? 'rgba(245, 158, 11, 0.22)'
            : 'rgba(15, 23, 42, 0.09)';
          ctx.lineWidth = 1.1;
          ctx.stroke();
        }

        // Crisp diamond/circle node
        ctx.beginPath();
        ctx.arc(x, y, n.radius, 0, Math.PI * 2);
        ctx.fillStyle = n.isAmber
          ? 'rgba(217, 119, 6, 0.38)'
          : 'rgba(15, 23, 42, 0.16)';
        ctx.fill();
      }

      // Faint constellation lines between close nodes
      const maxDist = width < 640 ? 110 : 165;
      ctx.lineWidth = 0.7;
      for (let i = 0; i < screenNodes.length; i++) {
        for (let j = i + 1; j < screenNodes.length; j++) {
          const dx = screenNodes[i].x - screenNodes[j].x;
          const dy = screenNodes[i].y - screenNodes[j].y;
          const dist = Math.hypot(dx, dy);
          if (dist < maxDist) {
            const alpha = (1 - dist / maxDist) * 0.075;
            ctx.strokeStyle =
              screenNodes[i].isAmber || screenNodes[j].isAmber
                ? `rgba(217, 119, 6, ${alpha.toFixed(3)})`
                : `rgba(15, 23, 42, ${(alpha * 0.85).toFixed(3)})`;
            ctx.beginPath();
            ctx.moveTo(screenNodes[i].x, screenNodes[i].y);
            ctx.lineTo(screenNodes[j].x, screenNodes[j].y);
            ctx.stroke();
          }
        }
      }
      ctx.restore();
    };

    const renderFrame = () => {
      const prevSmooth = smoothScrollY;
      smoothScrollY += (targetScrollY - smoothScrollY) * 0.1;
      const instantVel = smoothScrollY - prevSmooth;
      scrollVelocity += (instantVel - scrollVelocity) * 0.22;

      smoothPointerX += (pointerX - smoothPointerX) * 0.06;
      smoothPointerY += (pointerY - smoothPointerY) * 0.06;
      time += 0.012;

      const maxScroll = Math.max(1, document.documentElement.scrollHeight - height);
      const scrollProgress = Math.max(0, Math.min(1, smoothScrollY / maxScroll));

      ctx.clearRect(0, 0, width, height);

      // 1. Parallax blueprint grid & rotating amber crosshairs
      drawGridAndCrosshairs(smoothScrollY, Math.abs(scrollVelocity));

      // 2. Scroll-reactive topographic contour waves
      drawTopographicContours(smoothScrollY, scrollVelocity);

      // 3. Counter-rotating architectural compass rings
      const r1 = Math.min(width * 0.28, 270);
      const r2 = Math.min(width * 0.22, 210);
      drawAstrolabeRing(
        width * 0.86 - smoothPointerX * 14,
        height * 0.2 + scrollProgress * (height * 0.34) - smoothPointerY * 10,
        r1,
        smoothScrollY * 0.00085 + time * 0.04,
        false
      );
      drawAstrolabeRing(
        width * 0.1 + smoothPointerX * 12,
        height * 0.78 - scrollProgress * (height * 0.38) + smoothPointerY * 10,
        r2,
        -smoothScrollY * 0.0011 - time * 0.05,
        true
      );

      // 4. Multi-depth geometric particles & velocity streaks
      drawDepthNodes(smoothScrollY, scrollVelocity);

      // On low-power/mobile devices, stop RAF once scroll settles (0% idle CPU)
      const isSettled =
        Math.abs(targetScrollY - smoothScrollY) < 0.35 &&
        Math.abs(scrollVelocity) < 0.15;

      if (prefersReducedMotion || document.hidden || (isLowPower && isSettled)) {
        isRunning = false;
        return;
      }

      isRunning = true;
      rafId = requestAnimationFrame(renderFrame);
    };

    resize();
    window.addEventListener('resize', resize);
    window.addEventListener('scroll', onScroll, { passive: true });
    if (!isLowPower) {
      window.addEventListener('pointermove', onPointerMove, { passive: true });
    }
    document.addEventListener('visibilitychange', onVisibilityChange);

    renderFrame();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('pointermove', onPointerMove);
      document.removeEventListener('visibilitychange', onVisibilityChange);
    };
  }, []);

  return <canvas ref={canvasRef} className="scroll-bg-canvas" aria-hidden="true" />;
}
