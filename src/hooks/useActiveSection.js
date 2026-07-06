import { useEffect, useState } from 'react';

/**
 * Tracks which section is currently most visible in the viewport.
 * @param {string[]} sectionIds
 * @returns {string|null}
 */
export function useActiveSection(sectionIds = []) {
  const [active, setActive] = useState(null);

  useEffect(() => {
    if (sectionIds.length === 0) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        // Pick the entry with the largest intersectionRatio that's intersecting
        let best = null;
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          if (!best || entry.intersectionRatio > best.intersectionRatio) {
            best = entry;
          }
        }
        if (best) setActive(best.target.id);
      },
      {
        rootMargin: '-30% 0px -50% 0px',
        threshold: [0, 0.25, 0.5, 0.75, 1],
      }
    );

    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean);
    elements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, [sectionIds]);

  return active;
}
