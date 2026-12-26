import { useEffect, useRef, useState } from 'react';
import { useMediaQuery } from '@/hooks/useMediaQuery.js';
import { useReducedMotion } from '@/hooks/useReducedMotion.js';
import '@/components/effects/effects.css';

/**
 * Desktop-only custom cursor.
 * Mounts only when (hover: hover) and (pointer: fine) matches and the
 * user does NOT prefer reduced motion.
 */
export default function CustomCursor() {
  const finePointer = useMediaQuery('(hover: hover) and (pointer: fine)');
  const reducedMotion = useReducedMotion();
  const enabled = finePointer && !reducedMotion;

  const dotRef = useRef(null);
  const ringRef = useRef(null);
  const [interactive, setInteractive] = useState(false);

  useEffect(() => {
    if (!enabled) return undefined;

    document.documentElement.classList.add('custom-cursor-active');

    const dot = dotRef.current;
    const ring = ringRef.current;
    if (!dot || !ring) return undefined;

    let ringX = window.innerWidth / 2;
    let ringY = window.innerHeight / 2;
    let targetX = ringX;
    let targetY = ringY;
    let rafId;

    const onMove = (e) => {
      // Inner dot follows instantly.
      dot.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0) translate(-50%, -50%)`;
      targetX = e.clientX;
      targetY = e.clientY;

      const target = e.target;
      const isInteractive =
        target instanceof Element &&
        target.closest('a, button, [role="button"], [data-cursor="hover"]') !== null;
      setInteractive(isInteractive);
    };

    // Smooth ring follow — small lerp per frame.
    const tick = () => {
      ringX += (targetX - ringX) * 0.22;
      ringY += (targetY - ringY) * 0.22;
      ring.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%)`;
      rafId = requestAnimationFrame(tick);
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    rafId = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener('pointermove', onMove);
      cancelAnimationFrame(rafId);
      document.documentElement.classList.remove('custom-cursor-active');
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <>
      <div
        ref={dotRef}
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[9999] h-1.5 w-1.5 rounded-full bg-accent-cyan shadow-[0_0_12px_rgba(6,182,212,0.8)]"
        style={{ userSelect: 'none' }}
      />
      <div
        ref={ringRef}
        aria-hidden="true"
        className={`pointer-events-none fixed left-0 top-0 z-[9998] rounded-full border transition-[width,height,opacity,border-color] duration-200 ${
          interactive
            ? 'h-12 w-12 border-accent-cyan/80 opacity-90'
            : 'h-8 w-8 border-accent-cyan/40 opacity-60'
        }`}
        style={{
          userSelect: 'none',
          transitionTimingFunction: 'cubic-bezier(0.22, 1, 0.36, 1)',
        }}
      />
    </>
  );
}