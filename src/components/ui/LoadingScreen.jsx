import { AnimatePresence, motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { profile } from '@data/profile.js';

/**
 * Initial loading screen — shown until first paint, then fades out.
 * Pure CSS + a one-time fade. No spinner — feels too template-y.
 */
export default function LoadingScreen() {
  const [show, setShow] = useState(true);

  useEffect(() => {
    const t = setTimeout(() => setShow(false), 850);
    return () => clearTimeout(t);
  }, []);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          key="loader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-bg"
          aria-hidden="true"
        >
          <div className="flex flex-col items-center gap-3">
            <motion.div
              initial={{ scale: 0.92, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.4 }}
              className="font-display text-2xl font-semibold tracking-tight text-text"
            >
              {profile.initials}
            </motion.div>
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: 80 }}
              transition={{ duration: 0.7, ease: 'easeInOut' }}
              className="h-0.5 overflow-hidden rounded-full bg-bg-subtle"
            >
              <div className="h-full w-full origin-left animate-shimmer bg-gradient-to-r from-transparent via-accent to-transparent" />
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
