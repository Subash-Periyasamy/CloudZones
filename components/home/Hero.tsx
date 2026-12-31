import Image from "next/image";
import { leaders } from "@/lib/site";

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
        <div className="portraits">
          {leaders.map((l) => (
            <figure key={l.id}>
              <Image src={l.photo} alt={l.alt} width={800} height={1000} priority />
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
