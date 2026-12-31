"use client";

import { motion, useMotionValueEvent, useScroll, useTransform } from "motion/react";
import { useRef, useState } from "react";
import { services } from "@/lib/site";
import EnquireLink from "../EnquireLink";

function Line({ i, active }: { i: number; active: boolean }) {
  const ref = useRef<HTMLLIElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "start 0.62"] });
  const x = useTransform(scrollYProgress, [0, 1], [i % 2 ? "55vw" : "-55vw", "0vw"]);
  return (
    <li ref={ref} className={active ? "is-active" : ""}>
      <motion.div data-m style={{ x }}>
        <h3>{services[i].name}</h3>
        <p>{services[i].text}</p>
      </motion.div>
    </li>
  );
}

export default function Services() {
  const list = useRef<HTMLUListElement>(null);
  const [active, setActive] = useState(-1);
  const { scrollY } = useScroll();

  // The line nearest the middle of the screen lights up.
  useMotionValueEvent(scrollY, "change", () => {
    const el = list.current;
    if (!el) return;
    const box = el.getBoundingClientRect();
    const mid = window.innerHeight * 0.52 - box.top;
    setActive(mid < 0 || mid > box.height ? -1 : Math.floor((mid / box.height) * services.length));
  });

  return (
    <section className="services" id="services" data-sky="#1436a8">
      <div className="wrap">
        <h2>IT Solutions for Your Business</h2>
        <ul ref={list}>
          {services.map((s, i) => (
            <Line key={s.id} i={i} active={i === active} />
          ))}
        </ul>
        <EnquireLink className="button sun" interest="IT services">
          Discuss Your Project
        </EnquireLink>
      </div>
    </section>
  );
}
