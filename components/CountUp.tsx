"use client";

import { useEffect, useRef } from "react";

/** Counts a figure such as "1000+" up from zero once. Plain words stay still. */
export default function CountUp({ figure }: { figure: string }) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    const target = parseInt(figure, 10);
    if (!el || !target || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const suffix = figure.replace(/^\d+/, "");
    let frame = 0;
    const io = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      io.disconnect();
      const start = performance.now();
      const step = (now: number) => {
        const t = Math.min(1, Math.max(0, (now - start) / 1400));
        el.textContent = Math.round(target * (1 - (1 - t) ** 4)) + suffix;
        if (t < 1) frame = requestAnimationFrame(step);
      };
      frame = requestAnimationFrame(step);
    });
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(frame);
      el.textContent = figure;
    };
  }, [figure]);

  return (
    <>
      <span className="sr-only">{figure}</span>
      <span ref={ref} aria-hidden="true">
        {figure}
      </span>
    </>
  );
}
