"use client";

import { motion, useMotionValueEvent, useReducedMotion, useScroll, useSpring } from "motion/react";
import { useId, useRef, useState } from "react";
import { internshipPoints } from "@/lib/site";
import EnquireLink from "../EnquireLink";
import Plane from "../Plane";

type Route = { w: number; h: number; d: string; stops: [number, number][] };

const wide: Route = {
  w: 1200,
  h: 1180,
  d: "M1240 20C900-20 300 0 300 220C300 420 850 280 850 480C850 700 330 560 330 780C330 980 860 860 860 1060",
  stops: [[300, 220], [850, 480], [330, 780], [860, 1060]],
};
const narrow: Route = {
  w: 360,
  h: 720,
  d: "M380 4C260 0 46 0 46 100C46 190 78 180 78 280C78 380 40 370 40 470C40 570 72 560 72 650",
  stops: [[46, 100], [78, 280], [40, 470], [72, 650]],
};

function Flight({ route, className, size }: { route: Route; className: string; size: number }) {
  const box = useRef<HTMLDivElement>(null);
  const path = useRef<SVGPathElement>(null);
  const plane = useRef<SVGGElement>(null);
  const mask = useId();
  const still = useReducedMotion();
  const [reached, setReached] = useState(0);
  const { scrollYProgress } = useScroll({ target: box, offset: ["start 0.7", "end 0.62"] });
  const p = useSpring(scrollYProgress, { stiffness: 120, damping: 28, restDelta: 0.0005 });
  const last = route.stops[route.stops.length - 1];

  useMotionValueEvent(p, "change", (raw) => {
    const el = path.current;
    if (!el || !plane.current || still || !box.current?.offsetParent) return;
    const v = Math.min(1, Math.max(0, raw));
    const len = el.getTotalLength();
    const a = el.getPointAtLength(Math.max(0, v * len - 2));
    const b = el.getPointAtLength(Math.min(len, v * len + 2));
    const angle = (Math.atan2(b.y - a.y, b.x - a.x) * 180) / Math.PI;
    plane.current.setAttribute("transform", `translate(${b.x} ${b.y}) rotate(${angle}) scale(${size})`);
    setReached(route.stops.filter(([, y]) => b.y >= y - 12).length);
  });

  return (
    <div className={`flight ${className}`} ref={box} style={{ aspectRatio: `${route.w} / ${route.h}` }}>
      <svg viewBox={`0 0 ${route.w} ${route.h}`} aria-hidden="true">
        <mask id={mask} maskUnits="userSpaceOnUse" x="-50" y="-50" width={route.w + 100} height={route.h + 100}>
          <motion.path data-m d={route.d} fill="none" stroke="#fff" strokeWidth="40" style={{ pathLength: p }} />
        </mask>
        <path ref={path} d={route.d} className="trail" />
        <path d={route.d} className="trail bright" mask={`url(#${mask})`} />
        {route.stops.map(([x, y], i) => (
          <circle key={y} cx={x} cy={y} r={18 * size} className={i < reached || still ? "stop on" : "stop"} />
        ))}
        <g ref={plane} transform={`translate(${last[0]} ${last[1]}) rotate(90) scale(${size})`}>
          <Plane />
        </g>
      </svg>
      <ol>
        {internshipPoints.map((t, i) => (
          <li key={t} className={i % 2 ? "right" : ""} style={{ "--x": route.stops[i][0] / route.w, top: `${(route.stops[i][1] / route.h) * 100}%` } as React.CSSProperties}>
            {t}
          </li>
        ))}
      </ol>
    </div>
  );
}

export default function Internships() {
  return (
    <section className="internships" id="internships" data-sky="#1c49d8" data-sky-early>
      <div className="wrap">
        <div className="intern-head">
          <h2>Gain Real Project Experience</h2>
          <div>
            <p className="lead">Apply your knowledge to practical tasks and learn how the IT industry works.</p>
            <EnquireLink className="button sun" interest="Internship programs">
              Apply for an Internship
            </EnquireLink>
          </div>
        </div>
        <Flight route={wide} className="wide" size={1.5} />
        <Flight route={narrow} className="narrow" size={0.8} />
      </div>
    </section>
  );
}
