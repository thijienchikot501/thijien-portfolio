import '@/components/effects/effects.css';

/**
 * Three slow-floating radial gradient orbs.
 * Fixed position, behind all content, pointer-events-none.
 * On mobile the orbs are slightly smaller to reduce overdraw.
 */
export default function AmbientBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
    >
      <div
        className="effect-orb effect-orb--a -left-40 -top-40 h-[420px] w-[420px] sm:h-[520px] sm:w-[520px]"
        style={{ background: 'radial-gradient(circle, rgba(6,182,212,0.14), transparent 70%)' }}
      />
      <div
        className="effect-orb effect-orb--b right-0 top-1/3 h-[380px] w-[380px] sm:h-[480px] sm:w-[480px]"
        style={{ background: 'radial-gradient(circle, rgba(59,130,246,0.12), transparent 70%)' }}
      />
      <div
        className="effect-orb effect-orb--c -bottom-40 left-1/4 h-[440px] w-[440px] sm:h-[560px] sm:w-[560px]"
        style={{ background: 'radial-gradient(circle, rgba(139,92,246,0.12), transparent 70%)' }}
      />
    </div>
  );
}