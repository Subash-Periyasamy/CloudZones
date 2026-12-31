"use client";

import { useEffect, useRef } from "react";

/**
 * Brings each [data-reveal] element inside it into place as it scrolls into
 * view, once. Everything is visible by default, so it still shows without
 * JavaScript or when the visitor prefers no motion.
 */
export default function Reveal({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = ref.current;
    if (!root || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const items = [...root.querySelectorAll<HTMLElement>("[data-reveal]")].filter(
      (el) => el.getBoundingClientRect().top > innerHeight,
    );
    const io = new IntersectionObserver(
      (entries) => {
        entries
          .filter((e) => e.isIntersecting)
          .forEach((e, i) => {
            const el = e.target as HTMLElement;
            el.style.setProperty("--delay", `${i * 90}ms`);
            el.classList.remove("is-waiting");
            io.unobserve(el);
          });
      },
      { rootMargin: "0px 0px -8% 0px" },
    );
    items.forEach((el) => {
      el.classList.add("is-waiting");
      io.observe(el);
    });
    return () => {
      io.disconnect();
      items.forEach((el) => el.classList.remove("is-waiting"));
    };
  }, []);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
