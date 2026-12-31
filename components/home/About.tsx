import Link from "next/link";
import Arrow from "../Arrow";
import Reveal from "../Reveal";

const doors = [
  {
    id: "students",
    name: "For Students",
    text: "Prepare for a technology career through practical training, internships and real projects.",
    links: [
      { href: "#courses", label: "Courses & Training" },
      { href: "#internships", label: "Internship Programs" },
    ],
  },
  {
    id: "businesses",
    name: "For Businesses",
    text: "Strengthen your products with reliable IT solutions built for growing companies.",
    links: [
      { href: "#services", label: "IT Services" },
      { href: "#contact", label: "Discuss Your Project" },
    ],
  },
];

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
          <h2 data-reveal>Technology, Training and Growth</h2>
          <p className="lead" data-reveal>
            CloudZones brings IT services and technology education together. We help companies strengthen their products
            and help students build practical, job-ready skills.
          </p>
        </div>
        <div className="doors">
          {doors.map((d) => (
            <div className={`door ${d.id}`} key={d.id} data-reveal>
              <h3>{d.name}</h3>
              <p>{d.text}</p>
              <ul>
                {d.links.map((l) => (
                  <li key={l.href}>
                    <a href={l.href}>
                      {l.label}
                      <Arrow />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="thirds">
          {statements.map((s) => (
            <div key={s.name} data-reveal>
              <h3>{s.name}</h3>
              <p>{s.text}</p>
            </div>
          ))}
        </div>
        <Link className="text-link about-more" href="/about/">
          More about CloudZones
          <Arrow />
        </Link>
      </Reveal>
    </section>
  );
}
