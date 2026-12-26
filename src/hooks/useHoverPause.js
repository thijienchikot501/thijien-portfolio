import { useCallback, useState } from 'react';

/**
 * Returns { paused, onPointerEnter, onPointerLeave }.
 * Only pauses for mouse pointers — touch users should not accidentally
 * freeze the animation.
 */
export function useHoverPause(enabled = true) {
  const [paused, setPaused] = useState(false);

  const onPointerEnter = useCallback(
    (event) => {
      if (!enabled) return;
      if (event.pointerType !== 'mouse') return;
      setPaused(true);
    },
    [enabled]
  );

  const onPointerLeave = useCallback(() => setPaused(false), []);

  return { paused, onPointerEnter, onPointerLeave };
}