import { motion } from 'framer-motion';
import ProfileCenter from '@/components/orbital/ProfileCenter.jsx';
import OrbitRing from '@/components/orbital/OrbitRing.jsx';
import { orbitConfig } from '@/lib/orbitConfig.js';
import { useReducedMotion } from '@/hooks/useReducedMotion.js';
import { usePointerTilt } from '@/hooks/usePointerTilt.js';
import { useHoverPause } from '@/hooks/useHoverPause.js';
import { useMediaQuery } from '@/hooks/useMediaQuery.js';
import { durations, easings } from '@/lib/motion.js';
import '@/components/orbital/orbital.css';

/**
 * Full orbital system: 3 rings + central profile, with restrained pointer
 * parallax and hover-to-pause. Reduced-motion users get the static tilted
 * composition (rings stop spinning, tooltips and focus still work).
 */
export default function OrbitSystem() {
  const isReduced = useReducedMotion();
  const isMobile = useMediaQuery(`(max-width: ${orbitConfig.breakpoint - 1}px)`);

  const parallaxEnabled = !isReduced && !isMobile;
  const { ref, style, handlers } = usePointerTilt(parallaxEnabled);
  const pause = useHoverPause(!isReduced && !isMobile);

  return (
    <motion.div
      ref={ref}
      {...handlers}
      className="orbital-stage mx-auto"
      data-paused={pause.paused ? 'true' : 'false'}
      style={{
        ...style,
        maxWidth: isMobile
          ? orbitConfig.container.size.mobile
          : orbitConfig.container.size.desktop,
        '--orbital-perspective': `${
          isMobile ? orbitConfig.perspective.mobile : orbitConfig.perspective.desktop
        }px`,
      }}
      onPointerEnter={pause.onPointerEnter}
      onPointerLeave={() => {
        pause.onPointerLeave();
        handlers.onPointerLeave();
      }}
      initial={{ opacity: 0, scale: 0.94 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: durations.slow, ease: easings.easeInOut }}
    >
      {/* Subtle ambient radial glow behind everything */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-[15%] rounded-full bg-gradient-to-br from-accent-cyan/12 via-accent-blue/8 to-accent-violet/12 blur-3xl"
      />

      {/* Rings — outermost first so the innermost renders on top */}
      {[...orbitConfig.rings].reverse().map((ring) => (
        <OrbitRing key={ring.id} ring={ring} isMobile={isMobile} />
      ))}

      {/* Center disc — always in the middle, in front */}
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
        <div className="pointer-events-auto">
          <ProfileCenter isMobile={isMobile} />
        </div>
      </div>
    </motion.div>
  );
}