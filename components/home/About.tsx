"use client";

import { motion, useScroll, useTransform, type MotionValue } from "motion/react";
import Link from "next/link";
import { useRef } from "react";

const text =
  "CloudZones brings IT services and technology education together. We help companies strengthen their products and help students build practical, job-ready skills.".split(
    " ",
  );

const notes = [
  { title: "Our Vision", text: "To empower students and businesses to grow through technology.", tilt: [-14, -3] },
  {
    title: "Our Mission",
    text: "To deliver practical training and dependable IT solutions that create real value.",
    tilt: [12, 2],
  },
  {
    title: "Our Promise",
    text: "We are committed to learning, innovation, integrity and quality in everything we do.",
    tilt: [-10, -1.5],
  },
];

function Word({ p, i, children }: { p: MotionValue<number>; i: number; children: string }) {
  const opacity = useTransform(p, [i / text.length, (i + 1.5) / text.length], [0.22, 1]);
  return (
    <motion.span data-m style={{ opacity }}>
      {children}{" "}
    </motion.span>
  );
}

function Note({ note, i }: { note: (typeof notes)[number]; i: number }) {
  const ref = useRef<HTMLLIElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "start 0.55"] });
  const rotate = useTransform(scrollYProgress, [0, 1], note.tilt);
  const y = useTransform(scrollYProgress, [0, 1], [120 + i * 60, 0]);
  return (
    <li ref={ref}>
      <motion.div data-m className={`note n${i}`} style={{ rotate, y }}>
        <h3>{note.title}</h3>
        <p>{note.text}</p>
      </motion.div>
    </li>
  );
}

export default function About() {
  const ref = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.8", "end 0.5"] });
  return (
    <section className="about" id="about" data-sky="#a9dcff" data-sky-via="#fff3d1">
      <div className="wrap">
        <h2>Technology, Training and Growth</h2>
        <p className="light-up" ref={ref}>
          {text.map((w, i) => (
            <Word key={i} p={scrollYProgress} i={i}>
              {w}
            </Word>
          ))}
        </p>
        <ul className="notes">
          {notes.map((n, i) => (
            <Note key={n.title} note={n} i={i} />
          ))}
        </ul>
        <Link className="button ink" href="/about/">
          Read more about CloudZones
        </Link>
      </div>
    </section>
  );
}
