import { motion } from 'framer-motion';
import { cn } from '@/utils/cn.js';

/**
 * LiquidButton — CTA with liquid fill reveal + ripple on hover/tap.
 * Zinc monochrome palette: white primary, dark secondary.
 */
export default function LiquidButton({
  as = 'button',
  href,
  variant = 'primary',
  className,
  children,
  ...rest
}) {
  const isLink = as === 'a' && href;
  const Tag = isLink ? motion.a : motion[as] ?? motion.button;

  const baseClass = cn(
    'relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-button px-5 py-3 text-sm font-semibold',
    'transition-all duration-200',
    'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60 focus-visible:ring-offset-2 focus-visible:ring-offset-black',
    variant === 'primary' &&
      'bg-white text-black shadow-[0_0_24px_rgba(255,255,255,0.15)]',
    variant === 'secondary' &&
      'border border-white/20 bg-zinc-900/70 text-zinc-50 backdrop-blur-md',
    variant === 'ghost' && 'text-zinc-400',
    className
  );

  const liquidBg =
    variant === 'primary' ? 'bg-zinc-200' : 'bg-white/10';

  return (
    <Tag
      className={baseClass}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
      href={isLink ? href : undefined}
      {...rest}
    >
      <motion.span
        aria-hidden="true"
        className={cn(
          'pointer-events-none absolute inset-0 origin-bottom scale-y-0',
          liquidBg
        )}
        initial={false}
        whileHover={{ scaleY: 1 }}
        transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
      />
      <motion.span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-button border border-white/40 opacity-0"
        whileTap={{
          opacity: [0, 0.6, 0],
          scale: [1, 1.15, 1.25],
        }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
      />
      <span className="relative z-10 inline-flex items-center gap-2">
        {children}
      </span>
    </Tag>
  );
}