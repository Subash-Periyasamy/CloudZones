import { highlights } from "@/lib/site";
import CountUp from "../CountUp";

export default function Hero() {
  return (
    <section className="hero">
      <div className="wrap hero-row">
        <div className="hero-copy">
          <h1>Build Your Future With CloudZones</h1>
          <p className="lead">
            We build reliable IT solutions for growing companies and prepare students for technology careers through
            practical training, internships and real projects.
          </p>
          <div className="actions">
            <a className="button primary" href="#courses">
              Explore Programs
            </a>
            <a className="button secondary" href="#services">
              Explore Services
            </a>
          </div>
        </div>
        {/* The three bars form the CloudZones logo. */}
        <ul className="stack" aria-label="Highlights">
          {highlights.map((h) => (
            <li key={h.label}>
              <strong>
                <CountUp figure={h.figure} />
              </strong>{" "}
              {h.label}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
