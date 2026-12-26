import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { durations, easings } from '@/lib/motion.js';
import { cn } from '@/utils/cn.js';

/**
 * One technology chip.
 *
 * - Shows the tech name + (optional) learning label.
 * - Tooltip on hover OR keyboard focus (accessible — not hover-only).
 * - `aria-label` includes the tooltip text for screen readers.
 * - Reduced-motion is handled by root `MotionConfig reducedMotion="user"`.
 */
export default function SkillItem({ skill }) {
  const [open, setOpen] = useState(false);
  const { name, level, tooltip } = skill;

  const ariaLabel = tooltip ? `${name} — ${tooltip}` : name;

  return (
    <li className="relative">
      <motion.button
        type="button"
        onPointerEnter={() => setOpen(true)}
        onPointerLeave={() => setOpen(false)}
        onFocus={() => setOpen(true)}
        onBlur={() => setOpen(false)}
        aria-label={ariaLabel}
        className={cn(
          'group inline-flex items-center gap-2 rounded-full border border-border-subtle bg-bg-base/50 px-3 py-1.5 text-xs sm:text-sm',
          'text-text-secondary transition-all duration-200',
          'hover:-translate-y-0.5 hover:border-accent-cyan/50 hover:text-text-primary hover:shadow-[0_0_16px_-4px_rgba(6,182,212,0.4)]',
          'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-cyan focus-visible:ring-offset-2 focus-visible:ring-offset-bg-base'
        )}
        whileTap={{ scale: 0.96 }}
        transition={{ duration: durations.fast, ease: easings.easeOut }}
      >
        <span
          aria-hidden="true"
          className="h-1.5 w-1.5 rounded-full bg-accent-cyan/70 group-hover:bg-accent-cyan"
        />
        <span className="font-medium text-text-primary">{name}</span>
        {level && (
          <span
            className={cn(
              'ml-0.5 rounded-full border px-1.5 py-0.5 text-[10px] font-medium uppercase tracking-wide',
              'border-accent-blue/30 bg-accent-blue/10 text-accent-blue'
            )}
          >
            {level}
          </span>
        )}
      </motion.button>

      {/* Tooltip — shown above chip. z-50 so it's never clipped by sibling cards. */}
      <AnimatePresence>
        {open && tooltip && (
          <motion.span
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 4 }}
            transition={{ duration: durations.fast, ease: easings.easeOut }}
            role="tooltip"
            className="pointer-events-none absolute bottom-full left-1/2 z-50 mb-2 w-max max-w-[220px] -translate-x-1/2 rounded-md border border-border-subtle bg-bg-base/95 px-2.5 py-1.5 text-xs font-normal leading-snug text-text-primary shadow-lg backdrop-blur-md"
          >
            {tooltip}
          </motion.span>
        )}
      </AnimatePresence>
    </li>
  );
}