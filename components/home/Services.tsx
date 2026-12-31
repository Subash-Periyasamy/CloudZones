import { services } from "@/lib/site";
import EnquireLink from "../EnquireLink";
import Reveal from "../Reveal";

export default function Services() {
  return (
    <section className="band" id="services">
      <Reveal className="wrap">
        <div className="section-head">
          <div>
            <p className="label">Services</p>
            <h2>IT Solutions for Your Business</h2>
          </div>
          <EnquireLink className="button primary" interest="Business Idea">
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
