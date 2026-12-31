"use client";

import { motion, useScroll, useTransform, type MotionValue } from "motion/react";
import { useRef } from "react";
import { contact } from "@/lib/site";
import ContactForm from "../ContactForm";

// Points round the outline of a cloud, and where each star starts out.
const outline: [number, number][] = [
  [120, 400], [52, 350], [60, 268], [130, 222], [178, 120], [290, 58], [420, 72], [500, 142],
  [600, 112], [700, 152], [732, 240], [812, 270], [846, 344], [790, 400], [620, 408], [450, 402], [280, 408],
];
const scatter = outline.map((_, i) => [((i * 197) % 700) - 350, ((i * 131) % 420) - 260]);
const field = Array.from({ length: 70 }, (_, i) => ({
  left: `${(i * 61.8) % 100}%`.slice(0, 6).replace(/%?$/, "%"),
  top: `${(i * 37.3 + (i % 7) * 5) % 100}%`.slice(0, 6).replace(/%?$/, "%"),
  size: 2 + (i % 3),
}));

function Star({ p, i }: { p: MotionValue<number>; i: number }) {
  const x = useTransform(p, [0, 0.7], [scatter[i][0], 0]);
  const y = useTransform(p, [0, 0.7], [scatter[i][1], 0]);
  return <motion.circle data-m cx={outline[i][0]} cy={outline[i][1]} r={i % 3 ? 6 : 9} fill={i % 4 ? "#fff" : "#ffc226"} style={{ x, y }} />;
}

export default function Contact() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "center 0.5"] });
  const pathLength = useTransform(scrollYProgress, [0.68, 1], [0, 1]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [0, 1]);

  return (
    <section className="contact" id="contact" data-sky="#070f33">
      <motion.div data-m className="stars" style={{ opacity }} aria-hidden="true">
        {field.map((s, i) => (
          <i key={i} style={{ left: s.left, top: s.top, width: s.size, height: s.size }} />
        ))}
      </motion.div>
      <div className="wrap">
        <div className="constellation" ref={ref}>
          <svg viewBox="0 20 900 420" aria-hidden="true">
            <motion.path data-m d={`M${outline.map((o) => o.join(" ")).join("L")}Z`} fill="none" stroke="#7fa2f5" strokeWidth="2.5" style={{ pathLength }} />
            {outline.map((_, i) => (
              <Star key={i} p={scrollYProgress} i={i} />
            ))}
          </svg>
          <h2>Let’s Connect</h2>
        </div>
        <div className="contact-grid">
          <div>
            <p className="lead">Have a project in mind or want to join a program? Send us your enquiry.</p>
            <dl className="details">
              <div>
                <dt>Phone</dt>
                <dd>
                  {contact.phone ? <a href={`tel:${contact.phone.replace(/[^+\d]/g, "")}`}>{contact.phone}</a> : "[Number]"}
                </dd>
              </div>
              <div>
                <dt>Email</dt>
                <dd>{contact.email ? <a href={`mailto:${contact.email}`}>{contact.email}</a> : "[Email address]"}</dd>
              </div>
              <div>
                <dt>Address</dt>
                <dd>{contact.address || "[Office address]"}</dd>
              </div>
            </dl>
          </div>
          <ContactForm />
        </div>
      </div>
    </section>
  );
}
