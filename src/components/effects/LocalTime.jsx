import { useEffect, useState } from 'react';
import { Clock } from 'lucide-react';

/**
 * Displays the current time in Africa/Nairobi.
 * Updates every 60s. Pauses the interval when the tab is hidden.
 */
function formatNairobi(date) {
  try {
    return new Intl.DateTimeFormat('en-GB', {
      timeZone: 'Africa/Nairobi',
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
    }).format(date);
  } catch {
    // Fallback — some environments may not support Intl timezone data
    return date.toTimeString().slice(0, 5);
  }
}

export default function LocalTime() {
  const [time, setTime] = useState(() => formatNairobi(new Date()));

  useEffect(() => {
    let id;
    const start = () => {
      id = setInterval(() => setTime(formatNairobi(new Date())), 60_000);
    };
    const stop = () => {
      if (id) clearInterval(id);
    };

    const onVisibility = () => {
      if (document.visibilityState === 'visible') {
        setTime(formatNairobi(new Date()));
        start();
      } else {
        stop();
      }
    };

    if (document.visibilityState === 'visible') start();
    document.addEventListener('visibilitychange', onVisibility);

    return () => {
      stop();
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, []);

  return (
    <span className="inline-flex items-center gap-1.5 text-xs text-text-secondary">
      <Clock size={12} aria-hidden="true" className="text-accent-cyan" />
      <span>Nairobi, KE · {time}</span>
    </span>
  );
}