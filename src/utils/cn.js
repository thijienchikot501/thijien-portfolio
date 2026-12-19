/**
 * Minimal className merger.
 * Accepts strings; falsy values are ignored. No external dependency needed.
 */
export function cn(...classes) {
  return classes.filter(Boolean).join(' ');
}