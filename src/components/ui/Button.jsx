import { forwardRef } from 'react';
import { motion } from 'framer-motion';
import { cn } from '@utils/cn.js';

const VARIANTS = {
  primary:
    'bg-accent text-white hover:brightness-110 active:brightness-95 shadow-soft hover:shadow-glow',
  secondary:
    'bg-bg-card text-text border border-border hover:border-text-subtle hover:bg-bg-subtle',
  ghost: 'text-text hover:bg-bg-subtle',
};

const SIZES = {
  sm: 'h-9 px-3 text-sm gap-1.5',
  md: 'h-11 px-5 text-sm gap-2',
  lg: 'h-12 px-6 text-base gap-2',
};

/**
 * Button primitive.
 * Variants: primary | secondary | ghost
 * Sizes:    sm | md | lg
 *
 * Renders as <a> when `href` is passed, otherwise <button>.
 */
const Button = forwardRef(function Button(
  {
    variant = 'primary',
    size = 'md',
    href,
    external,
    download,
    icon: Icon,
    iconRight: IconRight,
    children,
    className,
    type = 'button',
    ...rest
  },
  ref
) {
  const cls = cn(
    'group relative inline-flex items-center justify-center rounded-md font-medium',
    'transition-all duration-200 ease-out-expo',
    'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-bg',
    'disabled:opacity-50 disabled:pointer-events-none',
    VARIANTS[variant],
    SIZES[size],
    className
  );

  const content = (
    <>
      {Icon && <Icon className="h-4 w-4 shrink-0 transition-transform group-hover:-translate-x-0.5" />}
      <span>{children}</span>
      {IconRight && (
        <IconRight className="h-4 w-4 shrink-0 transition-transform group-hover:translate-x-0.5" />
      )}
    </>
  );

  if (href) {
    return (
      <motion.a
        ref={ref}
        href={href}
        className={cls}
        target={external ? '_blank' : undefined}
        rel={external ? 'noopener noreferrer' : undefined}
        download={download || undefined}
        whileTap={{ scale: 0.98 }}
        {...rest}
      >
        {content}
      </motion.a>
    );
  }

  return (
    <motion.button ref={ref} type={type} className={cls} whileTap={{ scale: 0.98 }} {...rest}>
      {content}
    </motion.button>
  );
});

export default Button;
