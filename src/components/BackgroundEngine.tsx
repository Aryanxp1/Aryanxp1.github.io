import React, { useEffect, useRef } from 'react';

interface BackgroundEngineProps {
  scrollVelocityRef: React.MutableRefObject<number>;
  scrollProgressRef: React.MutableRefObject<number>;
  reducedMotion: boolean;
}

interface FlowParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  size: number;
  isAccent: boolean;
}

export const BackgroundEngine: React.FC<BackgroundEngineProps> = ({
  scrollVelocityRef,
  scrollProgressRef,
  reducedMotion,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    let animationFrameId = 0;
    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const pointer = {
      x: width * 0.65,
      y: height * 0.38,
      targetX: width * 0.65,
      targetY: height * 0.38,
      active: false,
    };

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const PARTICLE_COUNT = width < 768 ? 48 : 110;
    const spawnParticle = (): FlowParticle => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: 0,
      vy: 0,
      life: Math.random() * 140,
      maxLife: 160 + Math.random() * 160,
      size: Math.random() > 0.8 ? 1.8 : 1.1,
      isAccent: Math.random() > 0.84,
    });

    const particles: FlowParticle[] = Array.from({ length: PARTICLE_COUNT }, spawnParticle);

    const onPointerMove = (e: PointerEvent) => {
      pointer.targetX = e.clientX;
      pointer.targetY = e.clientY;
      pointer.active = true;
    };

    const onPointerLeave = () => {
      pointer.active = false;
    };

    window.addEventListener('resize', resize);
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerleave', onPointerLeave);

    let time = 0;

    // Deterministic pseudo-curl field using smooth trigonometric harmonics
    const fieldAngle = (x: number, y: number, t: number, scrollFactor: number) => {
      const nx = x * 0.0022;
      const ny = y * 0.0022 + scrollFactor * 1.8;
      return (
        Math.sin(nx * 1.7 + t * 0.28) * Math.cos(ny * 1.4 - t * 0.21) * Math.PI * 1.8 +
        Math.cos((nx + ny) * 0.9 + t * 0.12) * 1.1
      );
    };

    const drawStaticFrame = () => {
      ctx.clearRect(0, 0, width, height);
      // Subtle ambient radial warmth
      const grad = ctx.createRadialGradient(
        width * 0.72,
        height * 0.25,
        10,
        width * 0.72,
        height * 0.25,
        Math.max(width, height) * 0.65
      );
      grad.addColorStop(0, 'rgba(255, 77, 0, 0.07)');
      grad.addColorStop(0.5, 'rgba(0, 229, 163, 0.025)');
      grad.addColorStop(1, 'rgba(6, 6, 8, 0)');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, width, height);
    };

    if (reducedMotion) {
      drawStaticFrame();
      return () => {
        window.removeEventListener('resize', resize);
        window.removeEventListener('pointermove', onPointerMove);
        window.removeEventListener('pointerleave', onPointerLeave);
      };
    }

    const render = () => {
      time += 0.009;
      const vel = Math.min(Math.abs(scrollVelocityRef.current), 60);
      const scrollSigned = scrollVelocityRef.current;
      const scrollProg = scrollProgressRef.current;

      pointer.x += (pointer.targetX - pointer.x) * 0.08;
      pointer.y += (pointer.targetY - pointer.y) * 0.08;

      ctx.clearRect(0, 0, width, height);

      // 1. Dynamic ambient atmospheric aura that shifts gently with scroll progress
      const auraX = width * (0.72 - scrollProg * 0.35);
      const auraY = height * (0.28 + Math.sin(scrollProg * Math.PI) * 0.25);
      const aura = ctx.createRadialGradient(auraX, auraY, 10, auraX, auraY, Math.max(width, height) * 0.6);
      aura.addColorStop(0, `rgba(255, 77, 0, ${0.065 + vel * 0.0012})`);
      aura.addColorStop(0.45, 'rgba(0, 229, 163, 0.02)');
      aura.addColorStop(1, 'rgba(6, 6, 8, 0)');
      ctx.fillStyle = aura;
      ctx.fillRect(0, 0, width, height);

      // 2. Scroll-warped topographic wave contours (5 layered telemetry isolines)
      const contourCount = 5;
      for (let c = 0; c < contourCount; c++) {
        const baseY = height * (0.18 + c * 0.17);
        const alpha = 0.045 + (c === 2 ? 0.03 : 0);
        ctx.beginPath();
        ctx.strokeStyle = c === 2 ? `rgba(255, 77, 0, ${alpha + vel * 0.001})` : `rgba(244, 241, 234, ${alpha})`;
        ctx.lineWidth = c === 2 ? 1.1 : 0.8;

        const step = width < 768 ? 28 : 20;
        for (let x = 0; x <= width + step; x += step) {
          const dx = x - pointer.x;
          const distToMouse = Math.hypot(dx, baseY - pointer.y);
          const mouseLift = pointer.active && distToMouse < 260
            ? Math.sin((1 - distToMouse / 260) * Math.PI) * -32
            : 0;

          const wave =
            Math.sin(x * 0.0038 + time * (0.9 + c * 0.14) + scrollProg * 6 + c) * (24 + vel * 0.9) +
            Math.cos(x * 0.0085 - time * 0.6 + c * 1.7) * 10 +
            mouseLift;

          const y = baseY + wave;
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
      }

      // 3. Pointer-reactive architectural coordinate lattice
      const spacing = width < 768 ? 78 : 64;
      const maxInfluence = 210;
      const offsetY = (scrollProg * 360) % spacing;

      for (let gx = spacing * 0.5; gx < width; gx += spacing) {
        for (let gy = spacing * 0.5 - offsetY; gy < height + spacing; gy += spacing) {
          const dx = gx - pointer.x;
          const dy = gy - pointer.y;
          const dist = Math.hypot(dx, dy);

          if (dist < maxInfluence) {
            const strength = 1 - dist / maxInfluence;
            const pushX = (dx / (dist || 1)) * strength * 10;
            const pushY = (dy / (dist || 1)) * strength * 10;
            const px = gx + pushX;
            const py = gy + pushY;

            ctx.fillStyle = `rgba(255, 77, 0, ${0.18 + strength * 0.55})`;
            ctx.beginPath();
            ctx.arc(px, py, 1 + strength * 1.4, 0, Math.PI * 2);
            ctx.fill();
          } else {
            ctx.fillStyle = 'rgba(244, 241, 234, 0.06)';
            ctx.fillRect(gx - 0.5, gy - 0.5, 1, 1);
          }
        }
      }

      // 4. Curl-flow vector filaments driven by scroll velocity
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        const angle = fieldAngle(p.x, p.y, time, scrollProg);
        const speedBoost = 1 + vel * 0.12;

        const targetVx = Math.cos(angle) * 0.85 * speedBoost;
        const targetVy = Math.sin(angle) * 0.85 * speedBoost - scrollSigned * 0.045;

        p.vx += (targetVx - p.vx) * 0.14;
        p.vy += (targetVy - p.vy) * 0.14;

        // Cursor gentle orbit deflection
        const mdx = p.x - pointer.x;
        const mdy = p.y - pointer.y;
        const mdist = Math.hypot(mdx, mdy);
        if (pointer.active && mdist < 170 && mdist > 4) {
          const repulse = (1 - mdist / 170) * 0.9;
          p.vx += (-mdy / mdist) * repulse * 0.85 + (mdx / mdist) * repulse * 0.35;
          p.vy += (mdx / mdist) * repulse * 0.85 + (mdy / mdist) * repulse * 0.35;
        }

        const prevX = p.x;
        const prevY = p.y;
        p.x += p.vx;
        p.y += p.vy;
        p.life += 1;

        const lifeRatio = Math.sin((p.life / p.maxLife) * Math.PI);
        const alpha = Math.max(0, lifeRatio) * (p.isAccent ? 0.55 : 0.24);

        ctx.strokeStyle = p.isAccent
          ? `rgba(255, 77, 0, ${alpha})`
          : `rgba(244, 241, 234, ${alpha})`;
        ctx.lineWidth = p.size;
        ctx.beginPath();
        ctx.moveTo(prevX, prevY);
        ctx.lineTo(p.x, p.y);
        ctx.stroke();

        if (
          p.life >= p.maxLife ||
          p.x < -20 ||
          p.x > width + 20 ||
          p.y < -20 ||
          p.y > height + 20
        ) {
          particles[i] = spawnParticle();
          particles[i].life = 0;
        }
      }

      // 5. Subtle cursor spotlight ring
      if (pointer.active) {
        const ring = ctx.createRadialGradient(pointer.x, pointer.y, 0, pointer.x, pointer.y, 220);
        ring.addColorStop(0, 'rgba(255, 77, 0, 0.055)');
        ring.addColorStop(0.55, 'rgba(244, 241, 234, 0.015)');
        ring.addColorStop(1, 'rgba(6, 6, 8, 0)');
        ctx.fillStyle = ring;
        ctx.beginPath();
        ctx.arc(pointer.x, pointer.y, 220, 0, Math.PI * 2);
        ctx.fill();
      }

      animationFrameId = requestAnimationFrame(render);
    };

    animationFrameId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerleave', onPointerLeave);
    };
  }, [reducedMotion, scrollProgressRef, scrollVelocityRef]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 h-full w-full"
    />
  );
};
