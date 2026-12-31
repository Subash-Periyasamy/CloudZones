"use client";

import { motion, useScroll, useSpring, useTransform, type MotionValue } from "motion/react";
import { useRef } from "react";
import Cloud from "../Cloud";
import Plane from "../Plane";

const words = ["Build", "Your", "Future", "With", "CloudZones"];

/** depth: 1 is far away, 3 is right in front of the visitor. */
const clouds = [
  { cls: "c1", side: -1, depth: 1, shape: 2, shade: "#ffc79a" },
  { cls: "c2", side: 1, depth: 1, shape: 0, shade: "#ffc79a" },
  { cls: "c3", side: -1, depth: 2, shape: 1, shade: "#ffd0a6" },
  { cls: "c4", side: 1, depth: 2, shape: 2, shade: "#ffd0a6" },
  { cls: "c5", side: -1, depth: 3, shape: 0, shade: "#ffdcbb" },
  { cls: "c6", side: 1, depth: 3, shape: 1, shade: "#ffdcbb" },
] as const;

function DriftCloud({ p, cloud }: { p: MotionValue<number>; cloud: (typeof clouds)[number] }) {
  const x = useTransform(p, [0, 1], ["0vw", `${cloud.side * cloud.depth * 28}vw`]);
  const y = useTransform(p, [0, 1], ["0vh", `${cloud.depth * 14}vh`]);
  const scale = useTransform(p, [0, 1], [1, 1 + cloud.depth * 0.35]);
  return (
    <motion.div data-m className={`hero-cloud ${cloud.cls}`} style={{ x, y, scale }}>
      <Cloud shape={cloud.shape} shade={cloud.shade} />
    </motion.div>
  );
}

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const p = useSpring(scrollYProgress, { stiffness: 180, damping: 32, restDelta: 0.0005 });

  const scale = useTransform(p, [0, 0.75], [1, 2.6]);
  const fade = useTransform(p, [0.32, 0.68], [1, 0]);
  const restFade = useTransform(p, [0.12, 0.42], [1, 0]);
  const restY = useTransform(p, [0, 0.42], [0, 80]);
  const visibility = useTransform(p, (v) => (v > 0.42 ? "hidden" : "visible"));
  const sunY = useTransform(p, [0, 1], ["0vh", "-34vh"]);
  const sunScale = useTransform(p, [0, 1], [1, 1.5]);
  const farY = useTransform(p, [0, 0.8], ["0%", "180%"]);
  const nearY = useTransform(p, [0, 0.55], ["0%", "180%"]);
  const planeX = useTransform(p, [0, 0.8], ["0vw", "95vw"]);
  const planeY = useTransform(p, [0, 0.8], ["0vh", "-50vh"]);

  return (
    <section className="hero" ref={ref} data-sky="#ffc226">
      <div className="hero-stage">
        <motion.div data-m className="sun-wrap" style={{ y: sunY, scale: sunScale }}>
          <div className="sun-disc" />
        </motion.div>
        {clouds.slice(0, 4).map((c) => (
          <DriftCloud key={c.cls} p={p} cloud={c} />
        ))}

        <motion.svg data-m className="hill far" viewBox="0 0 1440 320" preserveAspectRatio="xMidYMax slice" style={{ y: farY }} aria-hidden="true">
          <path d="M0 190C240 90 420 120 640 170S1120 60 1440 150V320H0Z" fill="#f0682f" />
          <g fill="#b93d25">
            <path d="M1010 118V50a10 10 0 0 1 10-10h54a10 10 0 0 1 10 10v64ZM1096 112V84a10 10 0 0 1 10-10h84a10 10 0 0 1 10 10v28ZM300 126V72a10 10 0 0 1 10-10h40a10 10 0 0 1 10 10v54ZM372 126V96a10 10 0 0 1 10-10h70a10 10 0 0 1 10 10v36Z" />
            <path d="M1044 40V14h6v26ZM328 62V42h5v20Z" />
          </g>
          <g fill="#ffd257">
            <path d="M1024 56h12v12h-12zM1048 56h12v12h-12zM1024 80h12v12h-12zM1118 88h12v10h-12zM1142 88h12v10h-12zM1166 88h12v10h-12zM314 78h10v10h-10zM334 78h10v10h-10zM314 100h10v10h-10zM394 100h12v10h-12zM418 100h12v10h-12z" />
          </g>
        </motion.svg>
        <motion.svg data-m className="hill near" viewBox="0 0 1440 220" preserveAspectRatio="xMidYMax slice" style={{ y: nearY }} aria-hidden="true">
          <path d="M0 80C300 0 520 60 760 110S1200 130 1440 40V220H0Z" fill="#c9442a" />
          <path d="M0 80C300 0 520 60 760 110S1200 130 1440 40V62C1200 152 960 162 760 132S300 22 0 102Z" fill="#e2582f" />
        </motion.svg>

        {clouds.slice(4).map((c) => (
          <DriftCloud key={c.cls} p={p} cloud={c} />
        ))}

        <motion.svg data-m className="hero-plane" viewBox="-190 -40 230 90" style={{ x: planeX, y: planeY }} aria-hidden="true">
          <path d="M-184 44C-130 34-96 8-44 0" fill="none" stroke="#101a3d" strokeWidth="3" strokeLinecap="round" strokeDasharray="1 10" />
          <Plane />
        </motion.svg>

        <div className="hero-copy">
          <motion.h1 data-m style={{ scale, opacity: fade }}>
            {words.map((w, i) => (
              <span key={w}>
                <span className="pop" style={{ animationDelay: `${i * 90}ms` }}>
                  {w}
                </span>{" "}
              </span>
            ))}
          </motion.h1>
          <motion.div data-m style={{ opacity: restFade, y: restY, visibility }}>
            <p className="lead">
              We build reliable IT solutions for growing companies and prepare students for technology careers through
              practical training, internships and real projects.
            </p>
            <div className="actions">
              <a className="button ink" href="#courses">
                Explore Programs
              </a>
              <a className="button white" href="#services">
                Explore Services
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
