import { cn } from '@/utils/cn.js';

const base =
  'inline-flex items-center justify-center gap-2 rounded-button px-5 py-3 text-sm font-semibold transition-all duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-cyan focus-visible:ring-offset-2 focus-visible:ring-offset-bg-base';

const styles = {
  primary:
    'bg-gradient-to-r from-accent-cyan via-accent-blue to-accent-violet text-text-primary shadow-[0_0_24px_rgba(6,182,212,0.25)] hover:brightness-110 hover:shadow-[0_0_32px_rgba(6,182,212,0.4)]',
  secondary:
    'border border-border-subtle bg-transparent text-text-primary hover:border-accent-cyan/60 hover:shadow-[0_0_20px_rgba(6,182,212,0.2)]',
  ghost: 'bg-transparent text-text-secondary hover:text-accent-cyan',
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