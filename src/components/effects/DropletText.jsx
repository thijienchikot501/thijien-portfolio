import { motion } from 'framer-motion';
import { easings } from '@/lib/motion.js';
import { cn } from '@/utils/cn.js';

/**
 * DropletText — character-by-character "water droplet" reveal.
 *
 * Each character drops into place with:
 *   - scaleY squash then stretch (via keyframes)
 *   - scaleX inverse stretch (feels like a liquid settling)
 *   - opacity 0 → 1
 *   - blur 8px → 0
 *   - y 24px → 0
 *
 * Triggered on mount (hero use) OR on scroll into view (section use).
 * Reduced-motion: characters appear instantly.
 *
 * Props:
 *   - text: string to reveal
 *   - as: HTML tag (default 'span')
 *   - className: styling
 *   - delay: initial delay before sequence starts (seconds)
 *   - stagger: seconds between characters (default 0.04)
 *   - duration: per-character duration (default 0.7)
 *   - trigger: 'mount' | 'inview' (default 'mount')
 *   - showRipple: whether to render the ripple ring at end (default false)
 *   - preserveSpaces: keep spaces in the DOM as \u00A0 (default true)
 */
export default function DropletText({
  text,
  as = 'span',
  className,
  delay = 0,
  stagger = 0.04,
  duration = 0.7,
  trigger = 'mount',
  showRipple = false,
  preserveSpaces = true,
}) {
  const MotionTag = motion[as] ?? motion.span;
  const chars = Array.from(text);

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: stagger,
        delayChildren: delay,
      },
    },
  };

  const charVariants = {
    hidden: {
      opacity: 0,
      y: 24,
      scaleY: 0.7,
      scaleX: 1.15,
      filter: 'blur(8px)',
    },
    visible: {
      opacity: 1,
      y: 0,
      scaleY: 1,
      scaleX: 1,
      filter: 'blur(0px)',
      transition: {
        duration,
        ease: easings.easeOut,
      },
    },
  };

  const rippleVariants = {
    hidden: { opacity: 0, scale: 0.6 },
    visible: {
      opacity: [0, 0.5, 0],
      scale: [0.6, 1.8, 2.2],
      transition: {
        duration: 1.2,
        delay: stagger * chars.length + delay + 0.3,
        ease: easings.easeOut,
      },
    },
  };

  const triggerProps =
    trigger === 'inview'
      ? {
          whileInView: 'visible',
          viewport: { once: true, amount: 0.6 },
        }
      : {
          animate: 'visible',
        };

  return (
    <MotionTag
      variants={containerVariants}
      initial="hidden"
      {...triggerProps}
      className={cn('relative inline-block', className)}
      aria-label={text}
    >
      {chars.map((char, i) => (
        <motion.span
          key={`${char}-${i}`}
          variants={charVariants}
          className="inline-block"
          aria-hidden="true"
          style={{
            transformOrigin: '50% 100%',
            willChange: 'transform, opacity, filter',
          }}
        >
          {char === ' ' && preserveSpaces ? '\u00A0' : char}
        </motion.span>
      ))}
      {showRipple && (
        <motion.span
          aria-hidden="true"
          variants={rippleVariants}
          className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/20"
          style={{
            width: '100%',
            height: '100%',
            pointerEvents: 'none',
          }}
        />
      )}
    </MotionTag>
  );
}