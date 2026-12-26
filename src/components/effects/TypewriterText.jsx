import { useEffect, useMemo, useRef, useState } from 'react';
import { useInView } from 'framer-motion';
import { useReducedMotion } from '@/hooks/useReducedMotion.js';

const CHAR_MS = 28;
const PARAGRAPH_PAUSE_MS = 420;

/**
 * TypewriterText — automatic typewriter with kinetic word emphasis.
 *
 * As each word completes (i.e., a space is reached), the word is
 * checked against `emphasisWords`. If it matches, the word gets a
 * subtle silver highlight (via CSS class) — this animates in after
 * the last character of that word is typed.
 *
 * Uses plain text slices — no per-char motion components. The active
 * word gets its styling applied via React state (a Set of completed
 * "highlighted" word positions) so no re-render of previous text.
 */
export default function TypewriterText({
  paragraphs,
  className,
  emphasisWords = [],
}) {
  const containerRef = useRef(null);
  const reduced = useReducedMotion();
  const inView = useInView(containerRef, { once: true, amount: 0.4 });

  const emphasisSet = useMemo(
    () => new Set(emphasisWords.map((w) => w.toLowerCase())),
    [emphasisWords]
  );

  // Flatten timeline
  const timeline = useMemo(() => {
    const entries = [];
    paragraphs.forEach((p, pIdx) => {
      const chars = Array.from(p);
      chars.forEach((ch, cIdx) => {
        entries.push({
          paraIdx: pIdx,
          charIdx: cIdx,
          char: ch,
          pauseAfter: cIdx === chars.length - 1 && pIdx < paragraphs.length - 1,
        });
      });
    });
    return entries;
  }, [paragraphs]);

  const [flatIndex, setFlatIndex] = useState(0);
  const [done, setDone] = useState(false);
  const startedRef = useRef(false);

  useEffect(() => {
    if (!inView) return;
    if (startedRef.current) return;
    startedRef.current = true;

    if (reduced) {
      setFlatIndex(timeline.length);
      setDone(true);
      return;
    }

    let cancelled = false;
    let timerId = null;

    const step = () => {
      if (cancelled) return;
      setFlatIndex((prev) => {
        if (prev >= timeline.length) {
          setDone(true);
          return prev;
        }
        const entry = timeline[prev];
        const nextIdx = prev + 1;
        const delay = entry.pauseAfter ? PARAGRAPH_PAUSE_MS : CHAR_MS;

        timerId = setTimeout(() => {
          if (cancelled) return;
          if (nextIdx >= timeline.length) {
            setDone(true);
          } else {
            step();
          }
        }, delay);

        return nextIdx;
      });
    };

    timerId = setTimeout(step, CHAR_MS);

    return () => {
      cancelled = true;
      if (timerId) clearTimeout(timerId);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [inView, reduced]);

  const { paraBoundaries, fullText } = useMemo(() => {
    const boundaries = [];
    let acc = 0;
    paragraphs.forEach((p) => {
      const len = Array.from(p).length;
      boundaries.push({ start: acc, end: acc + len });
      acc += len;
    });
    return { paraBoundaries: boundaries, fullText: paragraphs.join('\n\n') };
  }, [paragraphs]);

  const getVisible = (pIdx) => {
    const { start, end } = paraBoundaries[pIdx];
    const chars = Array.from(paragraphs[pIdx]);
    if (flatIndex <= start) return '';
    if (flatIndex >= end) return paragraphs[pIdx];
    return chars.slice(0, flatIndex - start).join('');
  };

  const activeParaIdx = useMemo(() => {
    for (let i = 0; i < paraBoundaries.length; i++) {
      if (flatIndex >= paraBoundaries[i].start && flatIndex < paraBoundaries[i].end) {
        return i;
      }
    }
    for (let i = 0; i < paraBoundaries.length; i++) {
      if (flatIndex === paraBoundaries[i].end && i < paraBoundaries.length - 1) {
        return i;
      }
    }
    return -1;
  }, [flatIndex, paraBoundaries]);

  const cursorVisible = !done && !reduced && flatIndex > 0;

  /**
   * Render visible text with emphasis applied to whole words that
   * match `emphasisSet`. Splits by space, wraps emphasized words in a
   * styled span. This runs on each visible paragraph — cheap since
   * we're only operating on the small visible string, not the full text.
   */
  const renderWithEmphasis = (text) => {
    if (text.length === 0) return null;
    const tokens = text.split(/(\s+)/); // keep whitespace
    return tokens.map((token, i) => {
      const cleanWord = token.trim().replace(/[.,!?;:]+$/g, '').toLowerCase();
      const isEmphasized = emphasisSet.has(cleanWord) && token.trim().length > 0;
      if (isEmphasized) {
        return (
          <span
            key={i}
            className="typewriter-emphasis"
            style={{ whiteSpace: 'pre-wrap' }}
          >
            {token}
          </span>
        );
      }
      return (
        <span key={i} style={{ whiteSpace: 'pre-wrap' }}>
          {token}
        </span>
      );
    });
  };

  return (
    <div
      ref={containerRef}
      className={className}
      aria-label={fullText}
      role="region"
    >
      <span className="sr-only">{fullText}</span>

      <div aria-hidden="true" className="space-y-5">
        {paragraphs.map((paragraph, pIdx) => {
          const visible = getVisible(pIdx);
          const isComplete = flatIndex >= paraBoundaries[pIdx].end;
          const isActive = pIdx === activeParaIdx;
          const isRevealed = isComplete || isActive;

          return (
            <p
              key={pIdx}
              className="text-base leading-relaxed text-zinc-300"
              style={{
                opacity: isRevealed ? 1 : 0,
                transition: 'opacity 300ms ease-out',
                minHeight: isRevealed ? undefined : '1.65em',
              }}
            >
              {renderWithEmphasis(visible)}
              {isActive && cursorVisible && (
                <span className="typewriter-cursor" aria-hidden="true" />
              )}
            </p>
          );
        })}
      </div>
    </div>
  );
}