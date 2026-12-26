import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { cn } from '@/utils/cn.js';

/**
 * LiquidLink — navigation link with ripple underline on hover.
 *
 * Uses an SVG wave path for the underline — draws in from the center.
 * Works for internal (react-router `Link`) and external (anchor) links.
 */
export default function LiquidLink({
  to,
  href,
  children,
  className,
  external = false,
  onClick,
  ...rest
}) {
  const isInternal = Boolean(to);
  const Component = isInternal ? Link : 'a';

  return (
    <Component
      to={isInternal ? to : undefined}
      href={!isInternal ? href : undefined}
      target={external ? '_blank' : undefined}
      rel={external ? 'noopener noreferrer' : undefined}
      onClick={onClick}
      className={cn(
        'group relative inline-flex items-center rounded px-3 py-2 text-sm font-medium text-zinc-400 transition-colors duration-200 hover:text-zinc-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-cyan focus-visible:ring-offset-2 focus-visible:ring-offset-zinc-950',
        className
      )}
      {...rest}
    >
      {children}
      {/* Ripple underline */}
      <motion.span
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-3 bottom-0.5 h-px origin-center bg-gradient-to-r from-transparent via-white/60 to-transparent"
        initial={{ scaleX: 0, opacity: 0 }}
        whileHover={{ scaleX: 1, opacity: 1 }}
        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
      />
    </Component>
  );
}