import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { technologyIcons } from '@/components/orbital/icons/index.jsx';
import { technologies } from '@/data/technologies.js';
import { orbitConfig } from '@/lib/orbitConfig.js';
import { durations, easings } from '@/lib/motion.js';

export default function OrbitIcon({ techKey, radius, angle, tiltX, yaw, isMobile }) {
  const [hovered, setHovered] = useState(false);
  const tech = technologies[techKey];
  const Icon = technologyIcons[techKey];
  const chipSize = isMobile ? orbitConfig.icon.size.mobile : orbitConfig.icon.size.desktop;
  const glyphSize = isMobile ? orbitConfig.icon.innerSize.mobile : orbitConfig.icon.innerSize.desktop;

  const chipTransform = [
    `rotateZ(${angle}deg)`,
    `translateY(-${radius}px)`,
    `rotateZ(${-angle}deg)`,
    `rotateX(${-tiltX}deg)`,
    `rotateY(${-yaw}deg)`,
  ].join(' ');

  return (
    <div className="orbital-icon-slot" style={{ transform: chipTransform }}>
      <div className="orbital-icon-chip relative">
        <motion.button
          type="button"
          onPointerEnter={() => setHovered(true)}
          onPointerLeave={() => setHovered(false)}
          onFocus={() => setHovered(true)}
          onBlur={() => setHovered(false)}
          aria-label={tech.name}
          className="relative flex items-center justify-center rounded-full border border-border-subtle bg-bg-surface/80 text-text-primary backdrop-blur-md transition-colors duration-200 hover:border-accent-cyan/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-cyan focus-visible:ring-offset-2 focus-visible:ring-offset-bg-base"
          style={{
            width: chipSize,
            height: chipSize,
            color: tech.color,
            boxShadow: hovered
              ? `0 0 24px ${tech.color}80, 0 0 8px ${tech.color}40`
              : `0 0 12px ${tech.color}40`,
          }}
          whileHover={{ scale: 1.15 }}
          whileTap={{ scale: 0.95 }}
          transition={{ duration: durations.fast, ease: easings.easeOut }}
        >
          <Icon width={glyphSize} height={glyphSize} aria-hidden="true" style={{ color: tech.color }} />

          <AnimatePresence>
            {hovered && (
              <motion.span
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 4 }}
                transition={{ duration: durations.fast, ease: easings.easeOut }}
                role="tooltip"
                className="pointer-events-none absolute left-1/2 top-full z-50 mt-2 -translate-x-1/2 whitespace-nowrap rounded-md border border-border-subtle bg-bg-base/95 px-2 py-1 text-xs font-medium text-text-primary shadow-lg backdrop-blur-md"
              >
                {tech.name}
              </motion.span>
            )}
          </AnimatePresence>
        </motion.button>
      </div>
    </div>
  );
}