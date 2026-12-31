"use client";

import { motion, useScroll, useTransform, type MotionValue } from "motion/react";
import { useRef } from "react";
import { courses } from "@/lib/site";
import EnquireLink from "../EnquireLink";
import { AiArt, CloudArt, CodeArt, DevOpsArt } from "./Art";

const art = { cloud: CloudArt, devops: DevOpsArt, ai: AiArt, software: CodeArt } as const;

// In screen heights, matching .panel in globals.css: each card has a slot 1.02 tall,
// pins after 0.8, and the stack rests for 0.34 at the end.
const STEP = 1.02;
const PIN = 0.8;
const TOTAL = courses.length * STEP + 0.34;

function Panel({ i, p }: { i: number; p: MotionValue<number> }) {
  const c = courses[i];
  const Art = art[c.id as keyof typeof art];
  const enter = useTransform(p, [(i * STEP) / TOTAL, (i * STEP + PIN + 0.05) / TOTAL], [0, 1]);
  const covered = useTransform(p, [((i + 1) * STEP) / TOTAL, ((i + 1) * STEP + PIN) / TOTAL], [1, i === courses.length - 1 ? 1 : 0.9]);
  return (
    <li className={`panel ${c.id}`}>
      <motion.div data-m className="panel-face" style={{ scale: covered }}>
        <div>
          <h3>{c.name}</h3>
          <p>{c.text}</p>
        </div>
        <div className="art">
          <Art p={enter} />
        </div>
      </motion.div>
    </li>
  );
}

export default function Courses() {
  const ref = useRef<HTMLUListElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end end"] });
  return (
    <section className="courses" id="courses" data-sky="#a9dcff">
      <div className="wrap courses-head">
        <h2>Learn Skills the Industry Needs</h2>
        <EnquireLink className="button ink" interest="Courses and training">
          Enquire About Courses
        </EnquireLink>
      </div>
      <ul className="panels" ref={ref}>
        {courses.map((c, i) => (
          <Panel key={c.id} i={i} p={scrollYProgress} />
        ))}
      </ul>
    </section>
  );
}
