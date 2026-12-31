"use client";

import { motion, useTransform, type MotionValue } from "motion/react";

type P = { p: MotionValue<number> };

function Slide({ p, from, at = [0.2, 1], children }: P & { from: [number, number, number?]; at?: [number, number]; children: React.ReactNode }) {
  const x = useTransform(p, at, [from[0], 0]);
  const y = useTransform(p, at, [from[1], 0]);
  const rotate = useTransform(p, at, [from[2] ?? 0, 0]);
  return (
    <motion.g data-m style={{ x, y, rotate }}>
      {children}
    </motion.g>
  );
}

/** Server bars slide in and stack into the CloudZones cloud. */
export function CloudArt({ p }: P) {
  const bars = [
    { x: 150, y: 60, w: 160, f: "#ffc226", from: -420 },
    { x: 80, y: 150, w: 270, f: "#ffffff", from: 460 },
    { x: 20, y: 240, w: 380, f: "#a9dcff", from: -240 },
  ];
  return (
    <svg viewBox="0 0 420 380" aria-hidden="true">
      {bars.map((b, i) => (
        <Slide key={b.y} p={p} from={[b.from, 0]} at={[0.15 + i * 0.08, 0.82 + i * 0.08]}>
          <rect x={b.x} y={b.y} width={b.w} height="90" rx="45" fill={b.f} />
          <g fill="#101a3d">
            <circle className="blink" cx={b.x + 46} cy={b.y + 45} r="9" />
            <circle className="blink b" cx={b.x + 74} cy={b.y + 45} r="9" />
            <rect x={b.x + b.w - 58} y={b.y + 40} width="26" height="10" rx="5" />
          </g>
        </Slide>
      ))}
    </svg>
  );
}

/** The build and release loop, drawn on scroll, with work running round it. */
export function DevOpsArt({ p }: P) {
  const loop = "M210 190C160 110 120 80 90 80a110 110 0 0 0 0 220C120 300 160 270 210 190S300 80 330 80a110 110 0 0 1 0 220C300 300 260 270 210 190Z";
  const pathLength = useTransform(p, [0.2, 1], [0, 1]);
  return (
    <svg viewBox="-40 40 500 300" aria-hidden="true">
      <path d={loop} fill="none" stroke="#e2582f" strokeWidth="58" />
      <motion.path data-m d={loop} fill="none" stroke="#101a3d" strokeWidth="58" style={{ pathLength }} />
      <path d={loop} fill="none" stroke="#fff" strokeWidth="5" strokeDasharray="2 20" strokeLinecap="round" />
      {[0, 1, 2].map((i) => (
        <circle key={i} r="17" fill={["#ffc226", "#fff", "#a9dcff"][i]}>
          <animateMotion dur="7s" begin={`${-i * 2.33}s`} repeatCount="indefinite" path={loop} />
        </circle>
      ))}
    </svg>
  );
}

const nodes: [number, number, number][] = [
  [60, 90, 22], [60, 200, 28], [60, 310, 22],
  [200, 50, 24], [200, 150, 34], [200, 250, 30], [200, 345, 22],
  [350, 200, 52],
];
const links = [0, 1, 2].flatMap((a) => [3, 4, 5, 6].map((b) => [a, b])).concat([3, 4, 5, 6].map((a) => [a, 7]));

function Link2({ p, i }: P & { i: number }) {
  const [a, b] = links[i];
  const s = b === 7 ? 0.6 : 0.25 + (i % 4) * 0.05;
  const pathLength = useTransform(p, [s, s + 0.35], [0, 1]);
  return (
    <motion.path
      data-m
      d={`M${nodes[a][0]} ${nodes[a][1]}L${nodes[b][0]} ${nodes[b][1]}`}
      stroke={b === 7 ? "#ffc226" : "#5d82e8"}
      strokeWidth={b === 7 ? 7 : 4}
      style={{ pathLength }}
    />
  );
}

function Node({ p, i }: P & { i: number }) {
  const s = i < 3 ? 0.1 : i < 7 ? 0.4 : 0.72;
  const scale = useTransform(p, [s, s + 0.2, s + 0.27], [0, 1.25, 1]);
  const [x, y, r] = nodes[i];
  return (
    <motion.g data-m style={{ scale }}>
      <circle cx={x} cy={y} r={r} fill={i === 7 ? "#ffc226" : i < 3 ? "#a9dcff" : "#fff"} />
      {i === 7 && (
        <path d="M332 200l13 14 25-28" fill="none" stroke="#101a3d" strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" />
      )}
    </motion.g>
  );
}

/** Nodes connect layer by layer until the last one lights up. */
export function AiArt({ p }: P) {
  return (
    <svg viewBox="0 0 420 390" aria-hidden="true">
      {links.map((_, i) => (
        <Link2 key={i} p={p} i={i} />
      ))}
      {nodes.map((_, i) => (
        <Node key={i} p={p} i={i} />
      ))}
    </svg>
  );
}

/** Scattered code blocks snap together into a program. */
export function CodeArt({ p }: P) {
  const rows = [
    { x: 30, y: 40, w: 230, f: "#1c49d8", from: [-300, -160, -40] },
    { x: 80, y: 108, w: 130, f: "#fff", from: [260, -220, 50] },
    { x: 218, y: 108, w: 150, f: "#e2582f", from: [380, -60, -60] },
    { x: 80, y: 176, w: 250, f: "#101a3d", from: [-360, 60, 30] },
    { x: 130, y: 244, w: 110, f: "#fff", from: [-200, 240, -70] },
    { x: 248, y: 244, w: 90, f: "#1c49d8", from: [320, 180, 60] },
    { x: 30, y: 312, w: 160, f: "#e2582f", from: [-120, 320, 25] },
  ] as const;
  return (
    <svg viewBox="0 0 400 400" aria-hidden="true">
      {rows.map((r, i) => (
        <Slide key={i} p={p} from={[r.from[0], r.from[1], r.from[2]]} at={[0.1 + i * 0.04, 0.72 + i * 0.045]}>
          <rect x={r.x} y={r.y} width={r.w} height="60" rx="18" fill={r.f} />
          <rect x={r.x + 22} y={r.y + 25} width={r.w - 44} height="10" rx="5" fill={r.f === "#fff" ? "#101a3d" : "#fff"} />
        </Slide>
      ))}
    </svg>
  );
}
