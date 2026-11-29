"use client";

import { useEffect, useRef, useState } from "react";

/**
 * A stat that counts up from zero when it scrolls into view (for example "100+").
 * Visitors who prefer reduced motion — and anyone without JavaScript — see the final number.
 */
export function StatCounter({
  end,
  prefix = "",
  suffix = "",
  label,
  tone,
}: {
  end: number;
  prefix?: string;
  suffix?: string;
  label: string;
  tone?: "is-purple" | "is-green";
}) {
  const [value, setValue] = useState(end);
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) return;

    let frame = 0;
    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries[0].isIntersecting) return;
        observer.disconnect();
        const duration = 1400;
        const startedAt = performance.now();
        const tick = (now: number) => {
          // Clamped both ways: animation-frame timestamps can briefly predate the start
          // time on some browsers, which would otherwise count below zero.
          const progress = Math.min(Math.max((now - startedAt) / duration, 0), 1);
          // Ease out so the number lands softly instead of stopping abruptly.
          setValue(Math.min(end, Math.max(0, Math.round(end * (1 - Math.pow(1 - progress, 3))))));
          if (progress < 1) frame = window.requestAnimationFrame(tick);
        };
        setValue(0);
        frame = window.requestAnimationFrame(tick);
      },
      { threshold: 0.4 },
    );
    observer.observe(element);
    return () => {
      observer.disconnect();
      window.cancelAnimationFrame(frame);
    };
  }, [end]);

  return (
    <div>
      <span ref={ref} className={`stat-value${tone ? ` ${tone}` : ""}`}>
        {prefix}
        {value}
        {suffix}
      </span>
      <span className="stat-label">{label}</span>
    </div>
  );
}
