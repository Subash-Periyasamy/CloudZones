import { courses, services, type Interest } from "@/lib/site";
import EnquireLink from "../EnquireLink";

const paths: { title: string; items: { id: string; name: string }[]; action: string; interest: Interest }[] = [
  { title: "For students", items: courses, action: "Apply for an Internship", interest: "Internship programs" },
  { title: "For companies", items: services, action: "Discuss Your Project", interest: "IT services" },
];

export default function Hero() {
  return (
    <section className="hero">
      <div className="wrap hero-row">
        <div>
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
        <div className="paths">
          {paths.map((p) => (
            <div key={p.title}>
              <h2>{p.title}</h2>
              <ul>
                {p.items.map((item) => (
                  <li key={item.id}>{item.name}</li>
                ))}
              </ul>
              <EnquireLink className="text-link" interest={p.interest}>
                {p.action}
              </EnquireLink>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
