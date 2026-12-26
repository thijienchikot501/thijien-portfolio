/**
 * Fixed dot-grid background overlay.
 * 24px spacing, 4% white opacity, masked by a radial gradient that fades
 * toward the viewport edges — subtle "editorial canvas" texture.
 */
export default function DotGrid() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10"
      style={{
        backgroundImage:
          'radial-gradient(rgba(255,255,255,0.04) 1px, transparent 1px)',
        backgroundSize: '24px 24px',
        maskImage:
          'radial-gradient(ellipse at 50% 40%, black 30%, transparent 85%)',
        WebkitMaskImage:
          'radial-gradient(ellipse at 50% 40%, black 30%, transparent 85%)',
      }}
    />
  );
}