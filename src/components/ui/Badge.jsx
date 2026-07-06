import { cn } from '@utils/cn.js';

/**
 * Small label used for tech tags, filters, and category chips.
 */
export default function Badge({ children, className, as: Tag = 'span', ...rest }) {
  return (
    <Tag
      className={cn(
        'inline-flex items-center gap-1.5 rounded-md border border-border bg-bg-subtle',
        'px-2.5 py-1 text-xs font-medium text-text-muted',
        'transition-colors hover:border-text-subtle hover:text-text',
        className
      )}
      {...rest}
    >
      {children}
    </Tag>
  );
}
