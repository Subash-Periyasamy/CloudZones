import { services } from "@/lib/site";
import EnquireLink from "../EnquireLink";
import Reveal from "../Reveal";

export default function Services() {
  return (
    <section className="band tint" id="services">
      <Reveal className="wrap">
        <div className="section-head">
          <h2>IT Solutions for Your Business</h2>
          <EnquireLink className="button primary" interest="IT services">
            Discuss Your Project
          </EnquireLink>
        </div>
        <ul className="services">
          {services.map((s) => (
            <li key={s.id}>
              <h3>{s.name}</h3>
              <p>{s.text}</p>
            </li>
          ))}
        </ul>
      </Reveal>
    </section>
  );
}
