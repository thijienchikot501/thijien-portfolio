import { cn } from '@/utils/cn.js';

/**
 * Glassmorphism surface (Phase 1 §6.11).
 * For cards, panels and the orbital core — never for long body text.
 */
export default function GlassPanel({ as: Tag = 'div', className, children, ...rest }) {
  return (
    <Tag
      className={cn(
        'rounded-panel border border-border-subtle bg-bg-surface/55 p-6',
        'backdrop-blur-xl backdrop-saturate-150',
        'shadow-[inset_0_1px_0_rgba(248,250,252,0.06)]',
        className
      )}
      {...rest}
    >
      {children}
    </Tag>
  );
}