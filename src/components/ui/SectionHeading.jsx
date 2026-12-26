import { motion } from 'framer-motion';
import { variants, scrollReveal } from '@/lib/motion.js';
import DropletText from '@/components/effects/DropletText.jsx';
import { cn } from '@/utils/cn.js';

export default function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = 'left',
  className,
}) {
  const isCenter = align === 'center';

  return (
    <motion.div
      variants={variants.fadeUp}
      {...scrollReveal}
      className={cn(isCenter ? 'text-center' : 'text-left', className)}
    >
      {eyebrow && (
        <p
          className={cn(
            'font-mono text-xs uppercase tracking-[0.25em] text-accent-cyan',
            isCenter && 'mx-auto'
          )}
        >
          {eyebrow}
        </p>
      )}

      {title && typeof title === 'string' ? (
        <DropletText
          as="h2"
          text={title}
          trigger="inview"
          stagger={0.03}
          duration={0.6}
          className="mt-3 font-display text-3xl font-bold tracking-tight text-zinc-50 sm:text-4xl"
        />
      ) : (
        // If title is JSX (e.g. contains a span), keep the original
        <h2 className="mt-3 font-display text-3xl font-bold tracking-tight sm:text-4xl">
          {title}
        </h2>
      )}

      {subtitle && (
        <p
          className={cn(
            'mt-4 max-w-2xl text-base leading-relaxed text-zinc-400',
            isCenter && 'mx-auto'
          )}
        >
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}