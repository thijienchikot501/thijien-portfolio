import { cn } from '@/utils/cn.js';

export default function Container({ as: Tag = 'div', className, children, ...rest }) {
  return (
    <Tag
      className={cn('mx-auto w-full max-w-6xl px-6', className)}
      {...rest}
    >
      {children}
    </Tag>
  );
}