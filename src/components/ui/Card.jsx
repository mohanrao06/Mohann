import { motion } from 'framer-motion';
import { cn } from '@utils/cn.js';

/**
 * Generic card primitive with hover lift and optional border accent.
 */
export default function Card({ className, hover = true, children, ...rest }) {
  return (
    <motion.div
      whileHover={hover ? { y: -4 } : undefined}
      transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
      className={cn(
        'relative rounded-lg border border-border bg-bg-card p-6',
        'transition-colors duration-200 hover:border-text-subtle',
        className
      )}
      {...rest}
    >
      {children}
    </motion.div>
  );
}
