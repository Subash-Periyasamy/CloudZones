"use client";

import { animate, motion, useInView, useReducedMotion, useScroll, useTransform, type MotionValue } from "motion/react";
import { useEffect, useRef } from "react";
import { highlights } from "@/lib/site";
import Cloud from "../Cloud";

const drift = [
  ["-14vw", "8vw"],
  ["12vw", "-8vw"],
  ["-8vw", "12vw"],
];

function Count({ to, text }: { to: number; text: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const seen = useInView(ref, { once: true, amount: 0.8 });
  const still = useReducedMotion();
  useEffect(() => {
    const el = ref.current;
    if (!seen || still || !to || !el) return;
    const run = animate(0, to, {
      duration: 1.4,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => (el.textContent = `${Math.round(v)}+`),
      onComplete: () => (el.textContent = text),
    });
    return () => {
      run.stop();
      el.textContent = text;
    };
  }, [seen, still, to, text]);
  return (
    <>
      <span className="sr-only">{text}</span>
      <span ref={ref} aria-hidden="true">
        {text}
      </span>
    </>
  );
}

function Item({ i, p }: { i: number; p: MotionValue<number> }) {
  const h = highlights[i];
  const x = useTransform(p, [0, 1], drift[i]);
  return (
    <motion.li data-m style={{ x }}>
      <Cloud shape={i as 0 | 1 | 2} shade="#ffe3a0" />
      <p>
        <strong>
          <Count to={h.count} text={h.figure} />
        </strong>{" "}
        {h.label}
      </p>
    </motion.li>
  );
}

export default function Highlights() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  return (
    <section className="highlights" ref={ref} data-sky="#ffc226" aria-label="Highlights">
      <ul>
        {highlights.map((h, i) => (
          <Item key={h.label} i={i} p={scrollYProgress} />
        ))}
      </ul>
    </section>
  );
}
