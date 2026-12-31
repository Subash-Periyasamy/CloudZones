import { useId } from "react";

const shapes = [
  { c: [[95, 130, 55], [175, 85, 75], [270, 100, 62], [325, 140, 45]], r: [42, 120, 326, 65] },
  { c: [[80, 140, 45], [150, 100, 60], [235, 76, 75], [320, 130, 55]], r: [36, 120, 338, 65] },
  { c: [[90, 145, 40], [160, 115, 55], [250, 120, 60], [320, 145, 40]], r: [50, 125, 310, 60] },
];

/** A flat, two-tone cloud lit from above. */
export default function Cloud({
  shape = 0,
  light = "#fff",
  shade = "#ffd9b8",
  className,
}: {
  shape?: 0 | 1 | 2;
  light?: string;
  shade?: string;
  className?: string;
}) {
  const id = useId();
  const { c, r } = shapes[shape];
  const parts = (
    <>
      {c.map(([x, y, rad]) => (
        <circle key={x} cx={x} cy={y} r={rad} />
      ))}
      <rect x={r[0]} y={r[1]} width={r[2]} height={r[3]} rx={r[3] / 2} />
    </>
  );
  return (
    <svg viewBox="30 0 350 190" className={className} aria-hidden="true">
      <clipPath id={id}>{parts}</clipPath>
      <g fill={shade}>{parts}</g>
      <g clipPath={`url(#${id})`}>
        <g fill={light} transform="translate(0 -22)">
          {parts}
        </g>
      </g>
    </svg>
  );
}
