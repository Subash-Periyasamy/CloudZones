import { highlights } from "@/lib/site";

export default function Highlights() {
  return (
    <section className="highlights" aria-label="Highlights">
      <ul className="wrap">
        {highlights.map((h) => (
          <li key={h.label}>
            <strong>{h.figure}</strong> {h.label}
          </li>
        ))}
      </ul>
    </section>
  );
}
