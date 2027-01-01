import Image from "next/image";
import { highlights } from "@/lib/site";
import CountUp from "../CountUp";

export default function Hero() {
  return (
    <section className="hero">
      <div className="wrap hero-row">
        <div className="hero-copy">
          <h1>
            Build Your Future With <span>CloudZones</span>
          </h1>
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
          <ul className="figures" aria-label="Highlights">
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
        <Image
          className="photo"
          src="/images/hero-students.jpg"
          alt="Illustration of four students working together around a laptop"
          width={1536}
          height={1024}
          preload
          fetchPriority="high"
        />
      </div>
    </section>
  );
}
