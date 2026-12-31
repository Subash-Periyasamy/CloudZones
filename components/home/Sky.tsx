"use client";

import { motion, useScroll, useTransform } from "motion/react";
import { useEffect, useState } from "react";

/**
 * Fixed backdrop. Reads the `data-sky` colour of each section and blends from one
 * to the next as the boundary between them comes up the screen.
 */
export default function Sky() {
  const { scrollY } = useScroll();
  const [stops, setStops] = useState<{ at: number[]; color: string[] }>({ at: [0, 1], color: ["#ffc226", "#ffc226"] });

  useEffect(() => {
    const measure = () => {
      const vh = window.innerHeight;
      const at: number[] = [];
      const color: string[] = [];
      document.querySelectorAll<HTMLElement>("[data-sky]").forEach((el, i) => {
        const top = el.getBoundingClientRect().top + window.scrollY;
        const next = el.dataset.sky!;
        if (i === 0) {
          at.push(0);
          color.push(next);
          return;
        }
        // "early" sections change colour while still hidden under the course panels.
        const lead = el.hasAttribute("data-sky-early") ? vh * 0.6 : 0;
        const start = top - vh - lead;
        at.push(start);
        color.push(color[color.length - 1]);
        if (el.dataset.skyVia) {
          at.push(start + vh * 0.2);
          color.push(el.dataset.skyVia);
        }
        at.push(start + vh * 0.45);
        color.push(next);
      });
      setStops({ at, color });
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(document.body);
    return () => ro.disconnect();
  }, []);

  const backgroundColor = useTransform(scrollY, stops.at, stops.color);
  return <motion.div className="sky-backdrop" style={{ backgroundColor }} aria-hidden="true" />;
}
