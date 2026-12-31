import { highlights } from "@/lib/site";
import CountUp from "../CountUp";

export default function Highlights() {
  return (
    <section className="highlights" aria-label="Highlights">
      <ul className="wrap">
        {highlights.map((h) => (
          <li key={h.label}>
            <strong>
              <CountUp figure={h.figure} />
            </strong>{" "}
            {h.label}
          </li>
        ))}
      </ul>
    </section>
  );
}
