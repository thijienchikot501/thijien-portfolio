import { cn } from '@/utils/cn.js';

const base =
  'inline-flex items-center justify-center gap-2 rounded-button px-5 py-3 text-sm font-semibold transition-all duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60 focus-visible:ring-offset-2 focus-visible:ring-offset-black';

const styles = {
  primary:
    'bg-white text-black hover:bg-zinc-100 shadow-[0_0_24px_rgba(255,255,255,0.15)] hover:shadow-[0_0_32px_rgba(255,255,255,0.3)]',
  secondary:
    'border border-white/20 bg-zinc-900/70 text-zinc-50 backdrop-blur-md hover:border-white/40 hover:bg-zinc-900/90',
  ghost:
    'bg-transparent text-zinc-400 hover:text-white',
};

export default function Button({
  as: Tag = 'button',
  variant = 'primary',
  className,
  children,
  ...rest
}) {
  return (
    <Tag className={cn(base, styles[variant], className)} {...rest}>
      {children}
    </Tag>
  );
}