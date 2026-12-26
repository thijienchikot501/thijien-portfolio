import { motion } from 'framer-motion';
import OrbitIcon from '@/components/orbital/OrbitIcon.jsx';
import { orbitConfig } from '@/lib/orbitConfig.js';
import { durations, easings } from '@/lib/motion.js';

/**
 * One ring: an outer tilt plane + an inner spinning layer.
 *  - The plane applies `rotateX(tilt) rotateY(yaw)` once.
 *  - The spin layer runs the CSS keyframe rotation (via inline CSS vars).
 *  - Icons live inside the spin layer so they travel with the ring.
 */
export default function OrbitRing({ ring, isMobile }) {
  const radius = isMobile ? ring.radius.mobile : ring.radius.desktop;
  const diameter = radius * 2;
  const iconCount = ring.icons.length;
  const planeTransform = `rotateX(${ring.tiltX}deg) rotateY(${ring.yaw}deg) translateZ(${ring.z}px)`;

  return (
    <motion.div
      className="orbital-plane"
      style={{ transform: planeTransform }}
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: durations.slow, ease: easings.easeInOut }}
    >
      {/* Ring outline — an ellipse at the ring's radius, centered in the stage */}
      <div
        className="orbital-ring-outline"
        style={{
          width: diameter,
          height: diameter,
          left: '50%',
          top: '50%',
          marginLeft: -radius,
          marginTop: -radius,
          inset: 'auto',
          '--orbit-glow': ring.glow,
        }}
        aria-hidden="true"
      />

      {/* Spinning layer — icons travel with this */}
      <div
        className="orbital-spin"
        data-direction={ring.direction}
        style={{
          '--orbit-duration': `${ring.duration}s`,
        }}
      >
        {ring.icons.map((techKey, index) => {
          // Even spacing around the ring; start each ring with an offset
          // so icons don't all line up at 12 o'clock.
          const baseAngle = (360 / iconCount) * index;
          const staggerOffset =
            ring.id === 'inner' ? 20 : ring.id === 'middle' ? 60 : 40;
          const angle = baseAngle + staggerOffset;

          return (
            <OrbitIcon
              key={techKey}
              techKey={techKey}
              radius={radius}
              angle={angle}
              tiltX={ring.tiltX}
              yaw={ring.yaw}
              isMobile={isMobile}
            />
          );
        })}
      </div>
    </motion.div>
  );
}