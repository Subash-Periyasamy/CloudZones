import Link from "next/link";
import Reveal from "../Reveal";

const statements = [
  { name: "Our Vision", text: "To empower students and businesses to grow through technology." },
  { name: "Our Mission", text: "To deliver practical training and dependable IT solutions that create real value." },
  { name: "Our Promise", text: "We are committed to learning, innovation, integrity and quality in everything we do." },
];

export default function About() {
  return (
    <section className="band" id="about">
      <Reveal className="wrap">
        <div className="split">
          <div>
            <Link className="label" href="/about/">
              About Us
            </Link>
            <h2>Technology, Training and Growth</h2>
          </div>
          <div>
            <p className="lead">
              CloudZones brings IT services and technology education together. We help companies strengthen their
              products and help students build practical, job-ready skills.
            </p>
          </div>
        </div>
        <div className="thirds">
          {statements.map((s) => (
            <div key={s.name}>
              <h3>{s.name}</h3>
              <p>{s.text}</p>
            </div>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
