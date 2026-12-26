/**
 * Centralized orbital-system geometry and timing.
 * Every value here is consumed by OrbitSystem / OrbitRing / ProfileCenter.
 * Tweak animation feel from this file alone — no component edits needed.
 */
export const orbitConfig = {
  // Container perspective (px). Lower = more dramatic 3D distortion.
  perspective: { desktop: 1200, mobile: 800 },

  // Ring definitions — innermost first.
  // Each ring: radius in px (desktop), tilt in degrees, spin duration (s),
  // direction ('cw' | 'ccw'), z-offset (px) for depth layering.
  rings: [
    {
      id: 'inner',
      radius: { desktop: 190, mobile: 118 },
      tiltX: 16,
      yaw: 0,
      z: 30,
      duration: 18,
      direction: 'cw',
     glow: 'rgba(255,255,255,0.35)',
      icons: ['python', 'javascript'],
    },
    {
      id: 'middle',
      radius: { desktop: 270, mobile: 158 },
      tiltX: 12,
      yaw: -8,
      z: 0,
      duration: 28,
      direction: 'ccw',
      glow: 'rgba(212,212,216,0.3)',    
      icons: ['react', 'php', 'sql'],
    },
    {
      id: 'outer',
      radius: { desktop: 350, mobile: 200 },
      tiltX: 20,
      yaw: 6,
      z: -30,
      duration: 40,
      direction: 'cw',
      glow: 'rgba(161,161,170,0.3)', 
      icons: ['ai', 'ml', 'datascience'],
    },
  ],

  // Icon chip geometry
  icon: {
    size: { desktop: 48, mobile: 34 },   // chip diameter in px
    innerSize: { desktop: 26, mobile: 20 }, // glyph inside the chip
    gap: 12,                              // distance from ring center (px)
  },

  // Center profile disc
  center: {
    size: { desktop: 160, mobile: 112 },  // disc diameter
    floatAmplitude: 6,
    floatDuration: 6,
  },

  // Container square size — ensures the rings fit inside without clipping
  container: {
    size: { desktop: 760, mobile: 420 },  // outer box in px; radius*2 + margin
  },

  // Pointer parallax (degrees) — restrained
  parallax: {
    maxTilt: 4,
    spring: { stiffness: 120, damping: 20, mass: 0.4 },
  },

  // Breakpoint below which mobile geometry is used
  breakpoint: 768,
};