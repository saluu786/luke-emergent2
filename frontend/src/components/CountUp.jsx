import React, { useEffect, useRef, useState } from "react";

/**
 * Animated counter that counts up when scrolled into view.
 * Non-digit characters are preserved (e.g. "20+", "£0", "5★", "15+").
 */
export default function CountUp({
  value,
  duration = 1800,
  className = "",
  ...rest
}) {
  const ref = useRef(null);
  const [display, setDisplay] = useState("");
  const [started, setStarted] = useState(false);

  // Extract numeric portion
  const numericMatch = String(value).match(/-?\d+(?:\.\d+)?/);
  const targetNum = numericMatch ? parseFloat(numericMatch[0]) : 0;
  const prefix = numericMatch ? value.slice(0, numericMatch.index) : "";
  const suffix = numericMatch
    ? value.slice(numericMatch.index + numericMatch[0].length)
    : value;

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      setDisplay(value);
      setStarted(true);
      return;
    }
    let cancelled = false;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !cancelled) {
            cancelled = true;
            setStarted(true);
            io.disconnect();
            const start = performance.now();
            const tick = (t) => {
              const progress = Math.min(1, (t - start) / duration);
              const eased = 1 - Math.pow(1 - progress, 3);
              const cur = targetNum * eased;
              const asText =
                targetNum % 1 === 0
                  ? Math.round(cur).toString()
                  : cur.toFixed(1);
              setDisplay(`${prefix}${asText}${suffix}`);
              if (progress < 1) requestAnimationFrame(tick);
              else setDisplay(value);
            };
            requestAnimationFrame(tick);
          }
        });
      },
      { threshold: 0.4 },
    );
    io.observe(node);
    return () => {
      cancelled = true;
      io.disconnect();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <span ref={ref} className={className} {...rest}>
      {display || `${prefix}0${suffix}`}
    </span>
  );
}
