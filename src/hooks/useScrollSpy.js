import { useEffect, useState } from 'react';

/**
 * Tracks which section is currently in view.
 * Uses IntersectionObserver — no scroll listener, no layout thrash.
 *
 * @param {string[]} ids - Section ids in document order.
 * @param {string}   defaultId - Fallback id before any intersection.
 * @returns {string} The id of the section currently considered active.
 */
export function useScrollSpy(ids, defaultId = ids[0]) {
  const [active, setActive] = useState(defaultId);

  useEffect(() => {
    if (typeof window === 'undefined' || !('IntersectionObserver' in window)) {
      return undefined;
    }

    const elements = ids
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    if (elements.length === 0) return undefined;

    // Track visibility ratios for all observed sections.
    const ratios = new Map(elements.map((el) => [el.id, 0]));

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          ratios.set(entry.target.id, entry.isIntersecting ? entry.intersectionRatio : 0);
        }
        // Pick the most visible section; ties broken by document order.
        let bestId = defaultId;
        let bestRatio = 0;
        for (const id of ids) {
          const ratio = ratios.get(id) ?? 0;
          if (ratio > bestRatio) {
            bestRatio = ratio;
            bestId = id;
          }
        }
        setActive(bestId);
      },
      {
        // Trigger when section crosses the middle band of the viewport.
        rootMargin: '-40% 0px -55% 0px',
        threshold: [0, 0.25, 0.5, 0.75, 1],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [ids, defaultId]);

  return active;
}