import { useEffect } from 'react';

/**
 * Sets document.title on mount and updates on change.
 * Lightweight alternative to react-helmet for a small site.
 */
export function useDocumentTitle(title) {
  useEffect(() => {
    if (!title) return;
    const prev = document.title;
    document.title = title;
    return () => {
      // Only reset on unmount if the title is still what we set it to
      // (avoid overwriting if another component set it in the meantime).
      if (document.title === title) document.title = prev;
    };
  }, [title]);
}