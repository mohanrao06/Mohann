import { useCallback } from 'react';

/**
 * Smoothly scrolls to an element by id. Respects prefers-reduced-motion.
 * @param {number} offset  pixels to subtract from the target (e.g. for a sticky nav)
 */
export function useScrollTo(offset = 80) {
  return useCallback(
    (id) => {
      const el = document.getElementById(id);
      if (!el) return;
      const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const top = el.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: prefersReduced ? 'auto' : 'smooth' });
    },
    [offset]
  );
}
