import { internshipPoints } from "@/lib/site";
import EnquireLink from "../EnquireLink";
import Reveal from "../Reveal";

export default function Internships() {
  return (
    <section className="band tint" id="internships">
      <Reveal className="wrap split">
        <div data-reveal>
          <p className="label">Internship Programs</p>
          <h2>Gain Real Project Experience</h2>
          <p className="lead">Apply your knowledge to practical tasks and learn how the IT industry works.</p>
          <EnquireLink className="button primary" interest="Internship Programs">
            Apply for an Internship
          </EnquireLink>
        </div>
        <ul className="steps">
          {internshipPoints.map((t) => (
            <li key={t} data-reveal>
              {t}
            </li>
          ))}
        </ul>
      </Reveal>
    </section>
  );
}
