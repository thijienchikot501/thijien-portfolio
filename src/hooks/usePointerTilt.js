import { useRef } from 'react';
import { useMotionValue, useSpring, useTransform } from 'framer-motion';
import { orbitConfig } from '@/lib/orbitConfig.js';

export function usePointerTilt(enabled = true) {
  const ref = useRef(null);
  const px = useMotionValue(0);
  const py = useMotionValue(0);

  const rotateY = useSpring(
    useTransform(px, [-0.5, 0.5], [-orbitConfig.parallax.maxTilt, orbitConfig.parallax.maxTilt]),
    orbitConfig.parallax.spring
  );
  const rotateX = useSpring(
    useTransform(py, [-0.5, 0.5], [orbitConfig.parallax.maxTilt, -orbitConfig.parallax.maxTilt]),
    orbitConfig.parallax.spring
  );

  const onPointerMove = (event) => {
    if (!enabled) return;
    if (event.pointerType !== 'mouse') return;
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return;
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    px.set(x);
    py.set(y);
  };

  const onPointerLeave = () => {
    px.set(0);
    py.set(0);
  };

  return {
    ref,
    style: { rotateX, rotateY, transformPerspective: orbitConfig.perspective.desktop },
    handlers: { onPointerMove, onPointerLeave },
  };
}