import { cn } from '@/utils/cn.js';

/**
 * Centres content with a max width and responsive horizontal padding.
 * Used by every section to keep alignment consistent.
 */
export default function Container({ as: Tag = 'div', className, children, ...rest }) {
  return (
    <Tag className={cn('mx-auto w-full max-w-6xl px-5 sm:px-6 lg:px-8', className)} {...rest}>
      {children}
    </Tag>
  );
}