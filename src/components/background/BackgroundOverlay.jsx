/**
 * Dark readability overlay — sits on top of the background images,
 * below the content.
 *
 * Structure:
 *   1. Radial vignette — darker at edges, subtle center
 *   2. Vertical gradient — slightly darker at top (navbar) and bottom (footer)
 *   3. Very low opacity base — ensures text contrast even on bright image regions
 *
 * On pure black canvas + 15–25% image opacity, this overlay ensures
 * text remains highly readable (WCAG AA+) regardless of what the image shows.
 */
export default function BackgroundOverlay() {
  return (
    <>
      {/* Base darkening — 65% black — ensures consistent contrast */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 -z-10"
        style={{
          background: 'rgba(0, 0, 0, 0.65)',
        }}
      />
      {/* Radial vignette — darker at edges */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 -z-10"
        style={{
          background:
            'radial-gradient(ellipse at 50% 40%, transparent 30%, rgba(0,0,0,0.6) 100%)',
        }}
      />
      {/* Vertical gradient — darker at top and bottom */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 -z-10"
        style={{
          background:
            'linear-gradient(to bottom, rgba(0,0,0,0.5) 0%, transparent 15%, transparent 85%, rgba(0,0,0,0.6) 100%)',
        }}
      />
    </>
  );
}