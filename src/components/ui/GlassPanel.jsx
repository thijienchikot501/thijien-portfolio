import { cn } from '@/utils/cn.js';

export default function GlassPanel({ as: Tag = 'div', className, children, ...rest }) {
  return (
    <Tag
      className={cn(
        'rounded-panel border border-white/10 bg-zinc-900/70 p-6',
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