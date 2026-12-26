/**
 * Subtle futuristic grid that covers the entire viewport.
 * Fades out at the edges via a radial mask so it feels like a
 * "digital horizon" rather than a hard grid.
 */
export default function GridBackground() {
  return (
    <div
      className="absolute inset-0 opacity-[0.035]"
      style={{
        backgroundImage:
          'linear-gradient(to right, #f8fafc 1px, transparent 1px), linear-gradient(to bottom, #f8fafc 1px, transparent 1px)',
        backgroundSize: '56px 56px',
        maskImage: 'radial-gradient(ellipse at 50% 40%, black 30%, transparent 80%)',
        WebkitMaskImage: 'radial-gradient(ellipse at 50% 40%, black 30%, transparent 80%)',
      }}
    />
  );
}