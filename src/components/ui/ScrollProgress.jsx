import { motion } from 'framer-motion';
import { useScrollProgress } from '@hooks/useScrollProgress.js';

/**
 * Thin progress bar at the top of the page.
 */
export default function ScrollProgress() {
  const progress = useScrollProgress();
  return (
    <motion.div
      className="fixed left-0 top-0 z-50 h-0.5 origin-left bg-accent"
      style={{ scaleX: progress }}
      aria-hidden="true"
    />
  );
}
