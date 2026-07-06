import { motion } from 'framer-motion';
import { cn } from '@utils/cn.js';
import { fadeUp } from '@animations/variants.js';

/**
 * Section wrapper with a consistent vertical rhythm and a standard reveal animation.
 *
 * @param {string} id
 * @param {string} eyebrow   small label above the title
 * @param {string} title
 * @param {string} subtitle
 * @param {ReactNode} children
 * @param {string} className
 */
export default function Section({
  id,
  eyebrow,
  title,
  subtitle,
  children,
  className,
  containerClassName,
}) {
  return (
    <section
      id={id}
      className={cn('section-padding scroll-mt-24', className)}
      aria-labelledby={id ? `${id}-title` : undefined}
    >
      <div className={cn('container-x', containerClassName)}>
        {(eyebrow || title || subtitle) && (
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="mb-12 max-w-2xl"
          >
            {eyebrow && (
              <span className="mb-3 inline-flex items-center gap-2 text-xs font-medium uppercase tracking-wider text-accent">
                <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                {eyebrow}
              </span>
            )}
            {title && (
              <h2
                id={id ? `${id}-title` : undefined}
                className="font-display text-3xl font-semibold tracking-tight text-text md:text-4xl text-balance"
              >
                {title}
              </h2>
            )}
            {subtitle && (
              <p className="mt-3 text-base text-text-muted md:text-lg text-balance">{subtitle}</p>
            )}
          </motion.div>
        )}
        {children}
      </div>
    </section>
  );
}
