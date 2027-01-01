import { services } from "@/lib/site";
import Arrow from "../Arrow";
import EnquireLink from "../EnquireLink";
import Reveal from "../Reveal";

export default function Services() {
  return (
    <section className="band navy" id="services">
      <Reveal className="wrap split">
        <div data-reveal>
          <p className="label">Services</p>
          <h2>IT Solutions for Your Business</h2>
          <p className="lead">We help companies strengthen their products and take their businesses to the next level.</p>
          <EnquireLink className="button green" interest="Business Idea">
            Discuss Your Project
          </EnquireLink>
        </div>
        <ul className="services">
          {services.map((s) => (
            <li key={s.id} data-reveal>
              <div>
                <h3>
                  <EnquireLink interest="Business Idea" topic={s.name}>
                    {s.name}
                  </EnquireLink>
                </h3>
                <p>{s.text}</p>
              </div>
              <Arrow />
            </li>
          ))}
        </ul>
      </Reveal>
    </section>
  );
}
