"use client";

import { motion, useMotionValue, useScroll, useSpring, useTransform } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { leaders } from "@/lib/site";

function Leader({ i }: { i: number }) {
  const l = leaders[i];
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 0.5, 1], [i ? 140 : 60, 0, i ? -70 : -30]);

  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rotateY = useSpring(useTransform(mx, [-0.5, 0.5], [-9, 9]), { stiffness: 140, damping: 18 });
  const rotateX = useSpring(useTransform(my, [-0.5, 0.5], [7, -7]), { stiffness: 140, damping: 18 });

  return (
    <article
      ref={ref}
      onPointerMove={(e) => {
        if (e.pointerType !== "mouse") return;
        const r = e.currentTarget.getBoundingClientRect();
        mx.set((e.clientX - r.left) / r.width - 0.5);
        my.set((e.clientY - r.top) / r.height - 0.5);
      }}
      onPointerLeave={() => {
        mx.set(0);
        my.set(0);
      }}
    >
      <motion.div data-m style={{ y }}>
        <motion.div data-m className="cloud-photo" style={{ rotateX, rotateY, transformPerspective: 900 }}>
          <Image src={l.cloudPhoto} alt={l.alt} width={900} height={977} />
        </motion.div>
        <h3>{l.name}</h3>
        <p className="role">{l.role}</p>
        <p>{l.short}</p>
        <Link className="text-link" href={`/about/#${l.id}`}>
          Read {l.name}’s profile
        </Link>
      </motion.div>
    </article>
  );
}

export default function Leadership() {
  return (
    <section className="leadership" id="leadership" data-sky="#0d1f5c">
      <svg width="0" height="0" className="defs" aria-hidden="true">
        <clipPath id="cloud-frame" clipPathUnits="objectBoundingBox">
          <ellipse cx=".5" cy=".31" rx=".33" ry=".31" />
          <ellipse cx=".22" cy=".5" rx=".2" ry=".19" />
          <ellipse cx=".79" cy=".47" rx=".19" ry=".18" />
          <ellipse cx=".17" cy=".79" rx=".17" ry=".2" />
          <ellipse cx=".83" cy=".78" rx=".17" ry=".21" />
          <rect x=".15" y=".45" width=".7" height=".54" />
        </clipPath>
      </svg>
      <div className="wrap">
        <h2>Leadership</h2>
        <div className="leader-pair">
          {leaders.map((l, i) => (
            <Leader key={l.id} i={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
