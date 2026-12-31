const ink = "#101a3d";
const blue = "#1c49d8";
const pale = "#bcd2ff";
const sun = "#ffc226";

function Bar({ x, y, w, h = 90, fill }: { x: number; y: number; w: number; h?: number; fill: string }) {
  const mark = fill === blue ? "#fff" : ink;
  return (
    <>
      <rect x={x} y={y} width={w} height={h} rx={h / 2} fill={fill} />
      <circle cx={x + h * 0.5} cy={y + h / 2} r={h * 0.1} fill={mark} className="light" />
      <circle cx={x + h * 0.82} cy={y + h / 2} r={h * 0.1} fill={mark} />
      <rect x={x + w - h * 0.68} y={y + h * 0.44} width={h * 0.3} height={h * 0.12} rx={h * 0.06} fill={mark} />
    </>
  );
}

/** Code, a finished task list and the CloudZones server stack. */
export function HeroArt() {
  return (
    <svg className="hero-art" viewBox="0 0 560 460" aria-hidden="true">
      <rect width="560" height="460" rx="28" fill="#e6eeff" />
      <rect x="56" y="52" width="370" height="256" rx="16" fill="#fff" />
      <path d="M56 92V68a16 16 0 0 1 16-16h338a16 16 0 0 1 16 16v24Z" fill={ink} />
      <g fill="#fff">
        <circle cx="80" cy="72" r="5" />
        <circle cx="98" cy="72" r="5" />
        <circle cx="116" cy="72" r="5" />
      </g>
      {[
        [84, 118, 96, blue], [190, 118, 60, pale],
        [108, 146, 70, sun], [188, 146, 132, pale],
        [108, 174, 150, blue], [268, 174, 44, sun],
        [132, 202, 90, pale], [232, 202, 60, blue],
        [108, 230, 54, sun],
      ].map(([x, y, w, f]) => (
        <rect key={`${x}-${y}`} x={x} y={y} width={w} height="12" rx="6" fill={f as string} />
      ))}
      <g>
        <rect x="32" y="262" width="196" height="150" rx="16" fill="#cddcff" />
        <rect x="32" y="256" width="196" height="150" rx="16" fill="#fff" stroke="#cddcff" strokeWidth="2" />
        {[0, 1, 2].map((i) => (
          <g key={i}>
            <circle cx="62" cy={290 + i * 41} r="13" fill={sun} />
            <path
              className="tick"
              style={{ animationDelay: `${0.4 + i * 0.25}s` }}
              pathLength="1"
              d={`M56 ${290.5 + i * 41}l4.5 4.5 8-10`}
              fill="none"
              stroke={ink}
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <rect x="88" y={284 + i * 41} width={[112, 84, 100][i]} height="12" rx="6" fill={pale} />
          </g>
        ))}
      </g>
      <Bar x={352} y={222} w={118} h={62} fill={sun} />
      <Bar x={300} y={284} w={206} h={62} fill="#fff" />
      <Bar x={260} y={346} w={272} h={62} fill={blue} />
    </svg>
  );
}

export function CloudArt() {
  return (
    <svg viewBox="0 0 420 390" aria-hidden="true">
      <Bar x={150} y={60} w={160} fill={sun} />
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
      <path d={loop} fill="none" stroke={blue} strokeWidth="58" />
      <path d={loop} fill="none" stroke="#fff" strokeWidth="6" strokeDasharray="2 22" strokeLinecap="round" />
      <circle cx="90" cy="80" r="21" fill={sun} />
      <circle cx="330" cy="300" r="21" fill={sun} />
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
        <path key={`${a}-${b}`} d={`M${nodes[a][0]} ${nodes[a][1]}L${nodes[b][0]} ${nodes[b][1]}`} stroke={pale} strokeWidth="7" />
      ))}
      {nodes.map(([x, y, r], i) => (
        <circle key={i} cx={x} cy={y} r={r} fill={i === 7 ? sun : blue} />
      ))}
      <path d="M328 200l15 16 29-32" fill="none" stroke={ink} strokeWidth="11" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function CodeArt() {
  const rows: [number, number, number, string][] = [
    [30, 30, 230, blue], [80, 100, 130, pale], [222, 100, 150, sun], [80, 170, 250, blue],
    [130, 240, 110, sun], [252, 240, 100, pale], [30, 310, 160, blue],
  ];
  return (
    <svg viewBox="0 0 400 400" aria-hidden="true">
      {rows.map(([x, y, w, f]) => (
        <rect key={`${x}-${y}`} x={x} y={y} width={w} height="56" rx="16" fill={f} />
      ))}
    </svg>
  );
}
