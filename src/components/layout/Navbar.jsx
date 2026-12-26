import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { navItems } from '@/data/navigation.js';
import { siteConfig } from '@/data/site.js';
import { durations, easings } from '@/lib/motion.js';
import { cn } from '@/utils/cn.js';

/**
 * Navbar — 4 primary routes (Home / Projects / About / Contact).
 *
 * Active state is derived from `useLocation().pathname`:
 *   /                  → Home active
 *   /projects or
 *   /projects/:id      → Projects active
 *   /about             → About active
 *   /contact           → Contact active
 */
export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  // Close mobile menu on route change
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  const isActive = (item) => {
    if (item.to === '/') return pathname === '/';
    return pathname === item.to || pathname.startsWith(item.to + '/');
  };

  return (
    <header
  className={cn(
    'fixed inset-x-0 top-0 z-50 transition-colors duration-300',
    scrolled
      ? 'border-b border-white/5 bg-zinc-950/75 backdrop-blur-md'
      : 'border-b border-transparent bg-transparent'
  )}
>
      <nav
        aria-label="Primary"
        className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between px-5 sm:px-6 lg:px-8"
      >
        <Link
          to="/"
          className="group inline-flex items-center gap-2 rounded-button focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-cyan focus-visible:ring-offset-2 focus-visible:ring-offset-bg-base"
        >
          <span
            aria-hidden="true"
            className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-border-subtle bg-bg-surface/70 font-display text-xs font-bold text-accent-cyan"
          >
            {siteConfig.initials}
          </span>
          <span className="font-display text-sm font-semibold tracking-wide text-text-primary transition-colors group-hover:text-accent-cyan">
            {siteConfig.name.toUpperCase()}
          </span>
        </Link>

        <ul className="hidden items-center gap-1 md:flex">
          {navItems.map((item) => {
            const active = isActive(item);
            return (
              <li key={item.id}>
                <Link
                  to={item.to}
                  aria-current={active ? 'page' : undefined}
                  className={cn(
                    'relative rounded-button px-3 py-2 text-sm font-medium transition-colors duration-200',
                    'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-cyan focus-visible:ring-offset-2 focus-visible:ring-offset-bg-base',
                    active
                      ? 'text-text-primary'
                      : 'text-text-secondary hover:text-text-primary'
                  )}
                >
                  {item.label}
                  {active && (
                    <motion.span
                      layoutId="nav-underline"
                      className="absolute inset-x-3 -bottom-0.5 h-0.5 rounded-full bg-gradient-to-r from-accent-cyan via-accent-blue to-accent-violet"
                      transition={{ duration: durations.fast, ease: easings.easeOut }}
                    />
                  )}
                </Link>
              </li>
            );
          })}
        </ul>

        <button
          type="button"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          aria-controls="mobile-navigation"
          onClick={() => setOpen((v) => !v)}
          className="inline-flex h-10 w-10 items-center justify-center rounded-button border border-border-subtle bg-bg-surface/60 text-text-primary backdrop-blur-md transition-colors hover:border-accent-cyan/50 md:hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-cyan focus-visible:ring-offset-2 focus-visible:ring-offset-bg-base"
        >
          {open ? <X size={18} aria-hidden="true" /> : <Menu size={18} aria-hidden="true" />}
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-navigation"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: durations.fast, ease: easings.easeOut }}
            className="border-t border-border-subtle bg-bg-base/90 backdrop-blur-xl md:hidden"
          >
            <ul className="mx-auto flex max-w-6xl flex-col gap-1 px-5 py-4 sm:px-6">
              {navItems.map((item, index) => {
                const active = isActive(item);
                return (
                  <motion.li
                    key={item.id}
                    initial={{ opacity: 0, x: -12 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{
                      delay: 0.04 * index,
                      duration: durations.fast,
                      ease: easings.easeOut,
                    }}
                  >
                    <Link
                      to={item.to}
                      aria-current={active ? 'page' : undefined}
                      className={cn(
                        'block rounded-button px-3 py-2.5 text-base font-medium transition-colors',
                        'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-cyan focus-visible:ring-offset-2 focus-visible:ring-offset-bg-base',
                        active
                          ? 'bg-bg-surface/60 text-text-primary'
                          : 'text-text-secondary hover:bg-bg-surface/40 hover:text-text-primary'
                      )}
                    >
                      {item.label}
                    </Link>
                  </motion.li>
                );
              })}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}