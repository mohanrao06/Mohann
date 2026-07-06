import { cn } from '@utils/cn.js';

/**
 * Reusable section anchor link used in headers and the command palette.
 */
export default function SectionLink({ id, label, active, onClick, className }) {
  return (
    <a
      href={`#${id}`}
      onClick={(e) => {
        if (onClick) {
          e.preventDefault();
          onClick(id);
        }
      }}
      className={cn(
        'group relative px-1 py-2 text-sm font-medium transition-colors',
        active ? 'text-text' : 'text-text-muted hover:text-text',
        className
      )}
      aria-current={active ? 'page' : undefined}
    >
      {label}
      <span
        className={cn(
          'absolute -bottom-0.5 left-0 h-px bg-accent transition-all duration-300 ease-out-expo',
          active ? 'w-full' : 'w-0 group-hover:w-full'
        )}
        aria-hidden="true"
      />
    </a>
  );
}
