import React, { useEffect, useRef, useState } from "react";

/**
 * Wrap any content to fade/slide in once it enters the viewport.
 * Respects prefers-reduced-motion.
 *
 * props:
 *  - variant: 'up' | 'down' | 'left' | 'right' | 'zoom' | 'fade'
 *  - delay: ms to wait before animating (0..600)
 *  - duration: ms (default 700)
 *  - once: only animate once (default true)
 *  - threshold: IO threshold (default 0.15)
 */
export default function Reveal({
  children,
  variant = "up",
  delay = 0,
  duration = 1000,
  once = true,
  threshold = 0.15,
  className = "",
  as: Tag = "div",
  ...rest
}) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  const [reduceMotion, setReduceMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduceMotion(mq.matches);
    const h = (e) => setReduceMotion(e.matches);
    mq.addEventListener?.("change", h);
    return () => mq.removeEventListener?.("change", h);
  }, []);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    if (reduceMotion) {
      setVisible(true);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisible((prev) => (prev ? prev : true));
            if (once) io.unobserve(entry.target);
          } else if (!once) {
            setVisible((prev) => (prev ? false : prev));
          }
        });
      },
      { threshold, rootMargin: "0px 0px -60px 0px" },
    );
    io.observe(node);
    return () => io.disconnect();
  }, [once, threshold, reduceMotion]);

  const hidden = (() => {
    switch (variant) {
      case "up":
        return "opacity-0 translate-y-16";
      case "down":
        return "opacity-0 -translate-y-16";
      case "left":
        return "opacity-0 -translate-x-24";
      case "right":
        return "opacity-0 translate-x-24";
      case "zoom":
        return "opacity-0 scale-[0.85]";
      case "fade":
      default:
        return "opacity-0";
    }
  })();

  const shown = "opacity-100 translate-x-0 translate-y-0 scale-100";

  return (
    <Tag
      ref={ref}
      style={{
        transitionProperty: "opacity, transform",
        transitionDuration: `${duration}ms`,
        transitionTimingFunction: "cubic-bezier(0.22, 1, 0.36, 1)",
        transitionDelay: `${delay}ms`,
      }}
      className={`will-change-transform ${visible ? shown : hidden} ${className}`}
      {...rest}
    >
      {children}
    </Tag>
  );
}
