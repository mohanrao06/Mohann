import { useEffect, useRef, useState } from 'react';

/**
 * Animates a number from 0 (or from) to a target value.
 * Uses rAF for smooth, decoupled animation.
 *
 * @param {number} target
 * @param {object} opts { duration, startOnView, from }
 */
export function useCountUp(target, { duration = 1600, startOnView = true, from = 0 } = {}) {
  const [value, setValue] = useState(from);
  const [hasStarted, setHasStarted] = useState(false);
  const ref = useRef(null);
  const rafRef = useRef(null);

  useEffect(() => {
    if (!startOnView) {
      setHasStarted(true);
      return undefined;
    }
    const el = ref.current;
    if (!el) return undefined;
    const obs = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setHasStarted(true);
          obs.disconnect();
        }
      },
      { threshold: 0.3 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [startOnView]);

  useEffect(() => {
    if (!hasStarted) return undefined;
    const start = performance.now();
    const delta = target - from;

    const tick = (now) => {
      const t = Math.min(1, (now - start) / duration);
      // ease-out-quart
      const eased = 1 - Math.pow(1 - t, 4);
      setValue(from + delta * eased);
      if (t < 1) rafRef.current = requestAnimationFrame(tick);
    };
    rafRef.current = requestAnimationFrame(tick);
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [hasStarted, target, duration, from]);

  return { value, ref };
}
