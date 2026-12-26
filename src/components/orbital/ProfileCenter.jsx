import { motion } from 'framer-motion';
import { siteConfig } from '@/data/site.js';
import { orbitConfig } from '@/lib/orbitConfig.js';
import { easings } from '@/lib/motion.js';

/**
 * Central profile disc inside the orbital system.
 * Replace the monogram with a real photograph by:
 *   1. Adding the image under `src/assets/`.
 *   2. Importing it here.
 *   3. Swapping the <span> for <img src={photo} alt="Thijien Chikot" className="..." />.
 *      Use `object-cover` + the disc container's circular clip.
 */
export default function ProfileCenter({ isMobile }) {
  const size = isMobile ? orbitConfig.center.size.mobile : orbitConfig.center.size.desktop;

  return (
    <motion.div
      className="relative z-30 flex items-center justify-center"
      style={{ width: size, height: size }}
      animate={{
        y: [0, -orbitConfig.center.floatAmplitude, 0],
      }}
      transition={{
        duration: orbitConfig.center.floatDuration,
        repeat: Infinity,
        ease: easings.easeInOut,
      }}
    >
      {/* Ambient glow behind the disc */}
      <div
        aria-hidden="true"
        className="absolute inset-[-30%] rounded-full bg-gradient-to-br from-accent-cyan/25 via-accent-blue/15 to-accent-violet/25 blur-3xl"
      />

      {/* Glowing border ring */}
      <div
        aria-hidden="true"
        className="absolute inset-0 rounded-full border border-border-subtle"
        style={{
          boxShadow:
            '0 0 48px rgba(255,255,255,0.25), 0 0 32px rgba(161,161,170,0.2), inset 0 1px 0 rgba(248,250,252,0.06)',
        }}
      />

      {/* Glass disc */}
      <div
        className="relative flex h-full w-full items-center justify-center rounded-full bg-bg-surface/70 backdrop-blur-xl"
        style={{
          boxShadow:
            'inset 0 1px 0 rgba(248,250,252,0.08), inset 0 -1px 0 rgba(0,0,0,0.4)',
        }}
      >
        <span
          className="bg-gradient-to-br from-white via-zinc-200 to-zinc-400 bg-clip-text text-transparent"
          style={{ fontSize: size * 0.4 }}
          aria-hidden="true"
        >
          {siteConfig.initials}
        </span>
        <span className="sr-only">Profile image for {siteConfig.name}</span>
      </div>
    </motion.div>
  );
}