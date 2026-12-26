import { useEffect, useRef } from 'react';
import '@/components/effects/effects.css';

/**
 * Three large blurred gradient orbs — pure silver/white for the
 * monochrome black & zinc theme.
 *
 * Alpha values tuned for pure black canvas — subtle atmospheric
 * depth without any color tint.
 */
export default function GradientOrbs({ parallaxEnabled }) {
  const groupRef = useRef(null);

  useEffect(() => {
    if (!parallaxEnabled) return undefined;
    const group = groupRef.current;
    if (!group) return undefined;

    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;
    let rafId;
    let visible = document.visibilityState === 'visible';

    const onMove = (e) => {
      if (!visible) return;
      const nx = (e.clientX / window.innerWidth - 0.5) * 2;
      const ny = (e.clientY / window.innerHeight - 0.5) * 2;
      targetX = nx * 20;
      targetY = ny * 20;
    };

    const onVisibility = () => {
      visible = document.visibilityState === 'visible';
    };

    const tick = () => {
      currentX += (targetX - currentX) * 0.06;
      currentY += (targetY - currentY) * 0.06;
      group.style.transform = `translate3d(${currentX}px, ${currentY}px, 0)`;
      rafId = requestAnimationFrame(tick);
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('visibilitychange', onVisibility);
    rafId = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('visibilitychange', onVisibility);
      cancelAnimationFrame(rafId);
    };
  }, [parallaxEnabled]);

  return (
    <div ref={groupRef} className="absolute inset-0 will-change-transform">
      <div
        className="effect-orb effect-orb--a -left-40 -top-40 h-[420px] w-[420px] sm:h-[520px] sm:w-[520px]"
        style={{ background: 'radial-gradient(circle, rgba(255,255,255,0.04), transparent 70%)' }}
      />
      <div
        className="effect-orb effect-orb--b right-0 top-1/3 h-[380px] w-[380px] sm:h-[480px] sm:w-[480px]"
        style={{ background: 'radial-gradient(circle, rgba(255,255,255,0.035), transparent 70%)' }}
      />
      <div
        className="effect-orb effect-orb--c -bottom-40 left-1/4 h-[440px] w-[440px] sm:h-[560px] sm:w-[560px]"
        style={{ background: 'radial-gradient(circle, rgba(255,255,255,0.035), transparent 70%)' }}
      />
    </div>
  );
}