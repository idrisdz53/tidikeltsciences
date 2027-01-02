import { useEffect, useRef } from 'react';

const MAX_PARTICLES = 180;
const MIST_COLORS = [
  'rgba(92, 168, 255, 0.34)',  // Luminous DNA blue (#5CA8FF)
  'rgba(120, 199, 232, 0.28)', // Ice cyan (#78C7E8)
  'rgba(29, 98, 214, 0.32)',   // Deep cobalt blue
];

function createMistSprite(innerColor) {
  const size = 128;
  const offscreen = document.createElement('canvas');
  offscreen.width = size;
  offscreen.height = size;
  const ctx = offscreen.getContext('2d');
  if (!ctx) return offscreen;

  const half = size / 2;
  const gradient = ctx.createRadialGradient(half, half, 4, half, half, half);
  gradient.addColorStop(0, innerColor);
  gradient.addColorStop(0.32, innerColor.replace(/[\d.]+\)$/, '0.16)'));
  gradient.addColorStop(0.68, innerColor.replace(/[\d.]+\)$/, '0.05)'));
  gradient.addColorStop(1, 'rgba(0, 0, 0, 0)');

  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, size, size);
  return offscreen;
}

/**
 * Lightweight Canvas 2D swirling blue mist trail behind the custom DNA cursor.
 * - Zero external dependencies (no WebGL bundle weight)
 * - Auto-pauses when idle (0% CPU when mouse stops)
 * - Desktop fine pointers only; disabled for `prefers-reduced-motion`
 */
export function CursorMist() {
  const canvasRef = useRef(null);

  useEffect(() => {
    if (typeof window === 'undefined') return undefined;

    const finePointer = window.matchMedia('(pointer: fine)');
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (!finePointer.matches || reducedMotion.matches) return undefined;

    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    const sprites = MIST_COLORS.map(createMistSprite);
    const particles = [];
    let rafId = null;
    let lastTime = 0;
    let lastX = null;
    let lastY = null;
    let colorCounter = 0;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      const width = window.innerWidth;
      const height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const spawnPuff = (x, y, vx, vy, scale = 1) => {
      if (particles.length >= MAX_PARTICLES) {
        particles.shift();
      }
      const speed = Math.hypot(vx, vy);
      const angle = Math.atan2(vy, vx) || Math.random() * Math.PI * 2;
      const curlDir = colorCounter % 2 === 0 ? 1 : -1;

      particles.push({
        x,
        y,
        vx: vx * 0.18 + (Math.random() - 0.5) * 18,
        vy: vy * 0.18 + (Math.random() - 0.5) * 18,
        angle,
        stretch: Math.min(1 + speed * 0.0025, 1.65),
        radius: (26 + Math.min(speed * 0.04, 24) + Math.random() * 14) * scale,
        growth: 52 + Math.random() * 34,
        age: 0,
        life: 0.95 + Math.random() * 0.55,
        alpha: 0.42 + Math.random() * 0.2,
        curlFreq: 2.2 + Math.random() * 1.4,
        curlAmp: (26 + Math.random() * 24) * curlDir,
        phase: Math.random() * Math.PI * 2,
        sprite: sprites[colorCounter % sprites.length],
      });
      colorCounter += 1;
    };

    const step = (now) => {
      const dt = Math.min((now - lastTime) / 1000 || 0.016, 0.05);
      lastTime = now;

      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
      ctx.globalCompositeOperation = 'lighter';

      for (let i = particles.length - 1; i >= 0; i -= 1) {
        const p = particles[i];
        p.age += dt;
        if (p.age >= p.life) {
          particles.splice(i, 1);
          continue;
        }

        const progress = p.age / p.life;
        // Sinusoidal perpendicular curl produces smoky wisps rather than straight blobs
        const wave = Math.sin(p.age * p.curlFreq + p.phase) * p.curlAmp;
        const speedLen = Math.hypot(p.vx, p.vy) || 1;
        const perpX = -p.vy / speedLen;
        const perpY = p.vx / speedLen;

        p.x += (p.vx + perpX * wave) * dt;
        p.y += (p.vy + perpY * wave) * dt;
        p.vx *= 0.96;
        p.vy *= 0.96;
        p.angle += 0.35 * dt;

        const currentRadius = p.radius + p.growth * progress;
        const fade = (1 - progress) * (1 - progress);
        const fadeIn = Math.min(p.age / 0.12, 1);
        ctx.globalAlpha = p.alpha * fade * fadeIn;

        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.angle);
        ctx.scale(p.stretch, 1 / Math.sqrt(p.stretch));
        ctx.drawImage(
          p.sprite,
          -currentRadius,
          -currentRadius,
          currentRadius * 2,
          currentRadius * 2
        );
        ctx.restore();
      }

      ctx.globalAlpha = 1;
      ctx.globalCompositeOperation = 'source-over';

      if (particles.length > 0 && !document.hidden) {
        rafId = window.requestAnimationFrame(step);
      } else {
        rafId = null;
      }
    };

    const wake = () => {
      if (rafId === null && !document.hidden) {
        lastTime = performance.now();
        rafId = window.requestAnimationFrame(step);
      }
    };

    const handlePointerMove = (event) => {
      if (event.pointerType && event.pointerType !== 'mouse' && event.pointerType !== 'pen') {
        return;
      }
      const x = event.clientX;
      const y = event.clientY;

      if (lastX === null || lastY === null) {
        lastX = x;
        lastY = y;
        spawnPuff(x, y, 0, 0, 0.9);
        wake();
        return;
      }

      const dx = x - lastX;
      const dy = y - lastY;
      const dist = Math.hypot(dx, dy);

      if (dist > 4) {
        const steps = Math.min(Math.ceil(dist / 16), 4);
        for (let s = 1; s <= steps; s += 1) {
          const t = s / steps;
          spawnPuff(lastX + dx * t, lastY + dy * t, dx * 4.5, dy * 4.5, 1);
        }
        lastX = x;
        lastY = y;
        wake();
      }
    };

    const handlePointerDown = (event) => {
      if (event.pointerType && event.pointerType !== 'mouse' && event.pointerType !== 'pen') {
        return;
      }
      const burstCount = 6;
      for (let i = 0; i < burstCount; i += 1) {
        const angle = (Math.PI * 2 * i) / burstCount + Math.random() * 0.4;
        const speed = 70 + Math.random() * 60;
        spawnPuff(
          event.clientX,
          event.clientY,
          Math.cos(angle) * speed,
          Math.sin(angle) * speed,
          0.95
        );
      }
      wake();
    };

    const handlePointerLeave = () => {
      lastX = null;
      lastY = null;
    };

    resize();
    window.addEventListener('resize', resize, { passive: true });
    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('pointerdown', handlePointerDown, { passive: true });
    document.addEventListener('pointerleave', handlePointerLeave);

    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerdown', handlePointerDown);
      document.removeEventListener('pointerleave', handlePointerLeave);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[5] motion-reduce:hidden"
    />
  );
}
