import { motion } from 'framer-motion';
import { useReducedMotion } from '@/hooks/useReducedMotion.js';
import { cn } from '@/utils/cn.js';

/* ============================================================
   Shared easings
   ============================================================ */

const CINEMATIC_EASE = [0.16, 1, 0.3, 1];

/* ============================================================
   1. CinematicHeading — overflow mask + upward + opacity
   ============================================================ */

/**
 * Reveals text with a cinematic "unmask from below" effect.
 *
 * Structure:
 *   - Outer wrapper: overflow-hidden (clips the moving text)
 *   - Inner motion.span: starts y="120%" → animates to y="0"
 *   - Opacity: 0 → 1 (subtle, in case text is between lines)
 *
 * Reduced motion: fade only (no upward motion).
 */
export function CinematicHeading({
  children,
  as = 'h2',
  delay = 0,
  duration = 0.9,
  className,
}) {
  const reduced = useReducedMotion();
  const MotionTag = motion[as] ?? motion.h2;

  const variants = {
    hidden: reduced
      ? { opacity: 0 }
      : { opacity: 0, y: '120%' },
    visible: {
      opacity: 1,
      y: '0%',
      transition: {
        duration,
        delay,
        ease: CINEMATIC_EASE,
      },
    },
  };

  return (
    <MotionTag
      variants={variants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.6 }}
      className={cn('overflow-hidden', className)}
    >
      <motion.span
        variants={variants}
        className="inline-block"
        style={{ willChange: 'transform, opacity' }}
      >
        {children}
      </motion.span>
    </MotionTag>
  );
}

/* ============================================================
   2. WordByWord — tagline stagger (word-by-word rise)
   ============================================================ */

const wordContainer = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.1,
    },
  },
};

const wordItem = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: CINEMATIC_EASE },
  },
};

/**
 * Reveals text one word at a time with subtle upward motion.
 * Each word is an inline-block so transform applies per word.
 *
 * `emphasisWords` — Set of lowercase word stems to emphasize
 * (rendered with scale + silver highlight).
 */
export function WordByWord({
  text,
  as = 'h2',
  className,
  emphasisWords = [],
  delay = 0,
}) {
  const MotionTag = motion[as] ?? motion.h2;
  const words = text.split(' ');
  const emphasisSet = new Set(emphasisWords.map((w) => w.toLowerCase()));

  const containerVariants = {
    ...wordContainer,
    visible: {
      transition: {
        staggerChildren: 0.08,
        delayChildren: delay + 0.1,
      },
    },
  };

  return (
    <MotionTag
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.4 }}
      className={cn('inline-block', className)}
    >
      {words.map((word, i) => {
        // Strip punctuation to compare with emphasis set
        const cleanWord = word.replace(/[.,!?;:]+$/g, '').toLowerCase();
        const isEmphasized = emphasisSet.has(cleanWord);

        return (
          <motion.span
            key={`${word}-${i}`}
            variants={wordItem}
            className={cn(
              'inline-block',
              isEmphasized && 'font-semibold text-white'
            )}
            style={{ willChange: 'transform, opacity' }}
          >
            {word}
            {i < words.length - 1 ? '\u00A0' : ''}
          </motion.span>
        );
      })}
    </MotionTag>
  );
}

/* ============================================================
   3. BlurToFocus — closing statement
   ============================================================ */

/**
 * Reveals text with a blur-to-sharp transition + subtle scale.
 * Used for the closing statement to give it weight.
 */
export function BlurToFocus({
  children,
  as = 'p',
  delay = 0,
  duration = 0.9,
  className,
}) {
  const reduced = useReducedMotion();
  const MotionTag = motion[as] ?? motion.p;

  const variants = reduced
    ? {
        hidden: { opacity: 0 },
        visible: {
          opacity: 1,
          transition: { duration: 0.4, delay },
        },
      }
    : {
        hidden: {
          opacity: 0,
          filter: 'blur(12px)',
          scale: 0.96,
        },
        visible: {
          opacity: 1,
          filter: 'blur(0px)',
          scale: 1,
          transition: {
            duration,
            delay,
            ease: CINEMATIC_EASE,
          },
        },
      };

  return (
    <MotionTag
      variants={variants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.4 }}
      className={className}
      style={{ willChange: 'transform, opacity, filter' }}
    >
      {children}
    </MotionTag>
  );
}