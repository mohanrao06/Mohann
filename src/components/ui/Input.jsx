import { cn } from '@utils/cn.js';

/**
 * Animated input with floating label, used in the contact form.
 */
import { forwardRef, useId, useState } from 'react';

const Input = forwardRef(function Input(
  { label, error, multiline, className, id: idProp, ...rest },
  ref
) {
  const autoId = useId();
  const id = idProp || autoId;
  const [hasValue, setHasValue] = useState(Boolean(rest.defaultValue || rest.value));

  const Tag = multiline ? 'textarea' : 'input';

  return (
    <div className="relative">
      <Tag
        id={id}
        ref={ref}
        onBlur={(e) => setHasValue(Boolean(e.target.value))}
        onFocus={() => setHasValue(true)}
        placeholder=" "
        rows={multiline ? 5 : undefined}
        className={cn(
          'peer w-full rounded-md border border-border bg-bg-card px-3.5 pt-5 pb-2 text-sm text-text',
          'transition-colors placeholder-transparent',
          'focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent',
          error && 'border-rose-500 focus:border-rose-500 focus:ring-rose-500',
          multiline && 'resize-y min-h-[120px]',
          className
        )}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${id}-error` : undefined}
        {...rest}
      />
      <label
        htmlFor={id}
        className={cn(
          'pointer-events-none absolute left-3.5 top-1.5 text-xs font-medium text-text-muted transition-all',
          'peer-placeholder-shown:top-3.5 peer-placeholder-shown:text-sm',
          'peer-focus:top-1.5 peer-focus:text-xs peer-focus:text-accent',
          hasValue && 'top-1.5 text-xs',
          error && 'text-rose-500 peer-focus:text-rose-500'
        )}
      >
        {label}
      </label>
      {error && (
        <p id={`${id}-error`} className="mt-1.5 text-xs text-rose-500" role="alert">
          {error}
        </p>
      )}
    </div>
  );
});

export default Input;
