const ink = "#0b2540";
const blue = "#005fa8";
const pale = "#b5daf3";
const green = "#8cc63f";

function Bar({ x, y, w, h = 90, fill }: { x: number; y: number; w: number; h?: number; fill: string }) {
  const mark = fill === blue ? "#fff" : ink;
  return (
    <g className="slide">
      <rect x={x} y={y} width={w} height={h} rx={h / 2} fill={fill} />
      <circle cx={x + h * 0.5} cy={y + h / 2} r={h * 0.1} fill={mark} />
      <circle cx={x + h * 0.82} cy={y + h / 2} r={h * 0.1} fill={mark} />
      <rect x={x + w - h * 0.68} y={y + h * 0.44} width={h * 0.3} height={h * 0.12} rx={h * 0.06} fill={mark} />
    </g>
  );
}

export function CloudArt() {
  return (
    <svg viewBox="0 0 420 390" aria-hidden="true">
      <Bar x={150} y={60} w={160} fill={green} />
      <Bar x={80} y={150} w={270} fill={pale} />
      <Bar x={20} y={240} w={380} fill={blue} />
    </svg>
  );
}

/** The build and release loop. */
export function DevOpsArt() {
  const loop =
    "M210 190C160 110 120 80 90 80a110 110 0 0 0 0 220C120 300 160 270 210 190S300 80 330 80a110 110 0 0 1 0 220C300 300 260 270 210 190Z";
  return (
    <svg viewBox="-50 -5 520 390" aria-hidden="true">
      <path className="draw" pathLength="1" d={loop} fill="none" stroke={blue} strokeWidth="58" />
      <path d={loop} fill="none" stroke="#fff" strokeWidth="6" strokeDasharray="2 22" strokeLinecap="round" />
      <circle cx="90" cy="80" r="21" fill={green} />
      <circle cx="330" cy="300" r="21" fill={green} />
    </svg>
  );
}

const nodes: [number, number, number][] = [
  [60, 90, 24], [60, 200, 28], [60, 310, 24],
  [200, 50, 24], [200, 150, 32], [200, 250, 30], [200, 345, 24],
  [350, 200, 52],
];
const links = [0, 1, 2].flatMap((a) => [3, 4, 5, 6].map((b) => [a, b])).concat([3, 4, 5, 6].map((a) => [a, 7]));

export function AiArt() {
  return (
    <svg viewBox="0 0 420 390" aria-hidden="true">
      {links.map(([a, b]) => (
        <path className="draw" pathLength="1" key={`${a}-${b}`} d={`M${nodes[a][0]} ${nodes[a][1]}L${nodes[b][0]} ${nodes[b][1]}`} stroke={pale} strokeWidth="7" />
      ))}
      {nodes.map(([x, y, r], i) => (
        <circle key={i} cx={x} cy={y} r={r} fill={i === 7 ? green : blue} />
      ))}
      <path d="M328 200l15 16 29-32" fill="none" stroke={ink} strokeWidth="11" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function CodeArt() {
  const rows: [number, number, number, string][] = [
    [30, 30, 230, blue], [80, 100, 130, pale], [222, 100, 150, green], [80, 170, 250, blue],
    [130, 240, 110, green], [252, 240, 100, pale], [30, 310, 160, blue],
  ];
  return (
    <svg viewBox="0 0 400 400" aria-hidden="true">
      {rows.map(([x, y, w, f]) => (
        <rect className="slide" key={`${x}-${y}`} x={x} y={y} width={w} height="56" rx="16" fill={f} />
      ))}
    </svg>
  );
}
