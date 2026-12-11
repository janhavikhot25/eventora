import { useEffect, useRef } from 'react';
import { useReducedMotion } from 'framer-motion';

/**
 * Custom CelebrationCursor fallback animation.
 * Note: @reactbits-starter/celebration-cursor-tw requires a paid React Bits Pro
 * registry key in components.json and could not be installed via shadcn CLI.
 * This canvas overlay provides a lightweight confetti burst on booking confirmation
 * plus subtle trailing paper confetti near the cursor without blocking interaction.
 */
const CONFETTI_COLORS = [
  '#a855f7', // violet
  '#ec4899', // pink/magenta
  '#6366f1', // indigo
  '#38bdf8', // sky accent
  '#f472b6', // rose
  '#fde047', // warm gold spark
];

export default function CelebrationCursor({ active, triggerKey }) {
  const canvasRef = useRef(null);
  const particlesRef = useRef([]);
  const lastBurstKeyRef = useRef(null);
  const lastTrailTimeRef = useRef(0);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (!active || prefersReducedMotion) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animId = 0;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      canvas.style.width = `${window.innerWidth}px`;
      canvas.style.height = `${window.innerHeight}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    const spawnParticles = (x, y, count, speedScale = 1) => {
      for (let i = 0; i < count; i++) {
        const angle = Math.random() * Math.PI * 2;
        const velocity = (2 + Math.random() * 6.5) * speedScale;
        particlesRef.current.push({
          x,
          y,
          vx: Math.cos(angle) * velocity,
          vy: Math.sin(angle) * velocity - 2.5 * speedScale,
          w: 6 + Math.random() * 6,
          h: 4 + Math.random() * 4,
          color: CONFETTI_COLORS[Math.floor(Math.random() * CONFETTI_COLORS.length)],
          rotation: Math.random() * Math.PI * 2,
          vr: (Math.random() - 0.5) * 0.24,
          gravity: 0.14 + Math.random() * 0.08,
          drag: 0.985,
          life: 1,
          decay: 0.01 + Math.random() * 0.008,
          tiltPhase: Math.random() * Math.PI * 2,
        });
      }
      if (particlesRef.current.length > 260) {
        particlesRef.current.splice(0, particlesRef.current.length - 260);
      }
    };

    // Trigger initial confirmation burst exactly once per triggerKey
    if (triggerKey && lastBurstKeyRef.current !== triggerKey) {
      lastBurstKeyRef.current = triggerKey;
      const cx = window.innerWidth / 2;
      const cy = window.innerHeight * 0.38;
      spawnParticles(cx, cy, 75, 1.35);
      spawnParticles(cx - 120, cy + 20, 30, 1.05);
      spawnParticles(cx + 120, cy + 20, 30, 1.05);
    }

    const onPointerMove = (e) => {
      const now = performance.now();
      if (now - lastTrailTimeRef.current < 45) return;
      lastTrailTimeRef.current = now;
      spawnParticles(e.clientX, e.clientY, 2, 0.55);
    };

    const onPointerDown = (e) => {
      spawnParticles(e.clientX, e.clientY, 16, 0.9);
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerdown', onPointerDown, { passive: true });

    const render = () => {
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

      const list = particlesRef.current;
      for (let i = list.length - 1; i >= 0; i--) {
        const p = list[i];
        p.vx *= p.drag;
        p.vy = p.vy * p.drag + p.gravity;
        p.x += p.vx;
        p.y += p.vy;
        p.rotation += p.vr;
        p.tiltPhase += 0.14;
        p.life -= p.decay;

        if (p.life <= 0 || p.y > window.innerHeight + 40) {
          list.splice(i, 1);
          continue;
        }

        ctx.save();
        ctx.globalAlpha = Math.max(0, Math.min(1, p.life));
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rotation);
        ctx.scale(1, Math.cos(p.tiltPhase));
        ctx.fillStyle = p.color;
        ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
        ctx.restore();
      }

      animId = requestAnimationFrame(render);
    };

    animId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerdown', onPointerDown);
      particlesRef.current = [];
    };
  }, [active, triggerKey, prefersReducedMotion]);

  if (!active || prefersReducedMotion) return null;

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[60]"
    />
  );
}
