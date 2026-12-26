import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { siteConfig } from '@/data/site.js';

const SESSION_KEY = 'tc-loader-shown';

/**
 * One-time initial loading screen.
 * Only shows on the very first visit per session — after that, sessions
 * show the page immediately (no loader, no artificial delay).
 * Total duration ≤ 800ms.
 */
export default function LoadingScreen() {
  const [visible, setVisible] = useState(() => {
    if (typeof window === 'undefined') return false;
    return !sessionStorage.getItem(SESSION_KEY);
  });

  useEffect(() => {
    if (!visible) return undefined;
    sessionStorage.setItem(SESSION_KEY, '1');
    const t = setTimeout(() => setVisible(false), 800);
    return () => clearTimeout(t);
  }, [visible]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          role="status"
          aria-live="polite"
          aria-label="Loading portfolio"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="fixed inset-0 z-[200] flex items-center justify-center bg-bg-base"
        >
          <div className="flex flex-col items-center gap-6">
            <motion.div
              initial={{ scale: 0.85, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="inline-flex h-16 w-16 items-center justify-center rounded-full border border-border-subtle bg-bg-surface/80 font-display text-xl font-bold text-accent-cyan shadow-[0_0_40px_rgba(6,182,212,0.4)]"
            >
              {siteConfig.initials}
            </motion.div>
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: 120 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="h-0.5 rounded-full bg-gradient-to-r from-accent-cyan via-accent-blue to-accent-violet"
            />
            <span className="sr-only">Loading…</span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}