import { useEffect, useRef } from 'react';
import { useMediaQuery } from '@/hooks/useMediaQuery.js';
import { useReducedMotion } from '@/hooks/useReducedMotion.js';

/**
 * Cursor-reactive spotlight — a soft radial gradient that follows the
 * pointer. Monochrome white for clean editorial feel (no color clash).
 *
 * Disabled on touch (pointer: coarse) and reduced motion.
 * Uses a ref + direct style mutation — no React re-renders per move.
 */
export default function SpotlightOverlay() {
  const finePointer = useMediaQuery('(hover: hover) and (pointer: fine)');
  const reduced = useReducedMotion();
  const enabled = finePointer && !reduced;
  const ref = useRef(null);

  useEffect(() => {
    if (!enabled) return undefined;
    const el = ref.current;
    if (!el) return undefined;

    const onMove = (e) => {
      el.style.setProperty('--spot-x', `${e.clientX}px`);
      el.style.setProperty('--spot-y', `${e.clientY}px`);
      el.style.opacity = '1';
    };

    const onLeave = () => {
      el.style.opacity = '0';
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    document.documentElement.addEventListener('pointerleave', onLeave);
    document.documentElement.addEventListener('mouseleave', onLeave);

    return () => {
      window.removeEventListener('pointermove', onMove);
      document.documentElement.removeEventListener('pointerleave', onLeave);
      document.documentElement.removeEventListener('mouseleave', onLeave);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10"
      style={{
        background:
          'radial-gradient(600px circle at var(--spot-x, 50vw) var(--spot-y, 30vh), rgba(255,255,255,0.06), transparent 70%)',
        opacity: 0,
        transition: 'opacity 400ms ease-out',
      }}
    />
  );
}