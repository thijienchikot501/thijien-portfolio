import { useMemo } from 'react';
import { useMediaQuery } from '@/hooks/useMediaQuery.js';
import '@/components/effects/effects.css';

// Deterministic PRNG — avoids Math.random() so re-mounts are stable
function mulberry32(seed) {
  return function () {
    let t = (seed += 0x6d2b79f5);
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const COLORS = ['#ffffff', '#e4e4e7', '#a1a1aa'];

/**
 * DOM-based particle field. 20 particles on desktop, 10 on mobile.
 * Pure CSS drift — no JavaScript per frame.
 */
export default function ParticleField() {
  const isDesktop = useMediaQuery('(min-width: 768px)');
  const count = isDesktop ? 20 : 10;

  const particles = useMemo(() => {
    const rand = mulberry32(42);
    return Array.from({ length: count }).map((_, i) => {
      const size = 1 + Math.floor(rand() * 3);
      const left = rand() * 100;
      const top = rand() * 100;
      const dur = 40 + rand() * 50;
      const delay = -rand() * 40;
      const dx = (rand() - 0.5) * 60;
      const dy = (rand() - 0.5) * 60;
      const oMin = 0.1 + rand() * 0.1;
      const oMax = oMin + 0.15 + rand() * 0.1;
      const color = COLORS[i % COLORS.length];
      return { id: i, size, left, top, dur, delay, dx, dy, oMin, oMax, color };
    });
  }, [count]);

  return (
    <>
      {particles.map((p) => (
        <span
          key={p.id}
          className="effect-particle"
          style={{
            width: p.size,
            height: p.size,
            left: `${p.left}%`,
            top: `${p.top}%`,
            background: p.color,
            boxShadow: `0 0 ${p.size * 4}px ${p.color}`,
            '--p-dur': `${p.dur}s`,
            '--p-delay': `${p.delay}s`,
            '--p-x': `${p.dx}px`,
            '--p-y': `${p.dy}px`,
            '--p-o-min': p.oMin,
            '--p-o-max': p.oMax,
          }}
        />
      ))}
    </>
  );
}