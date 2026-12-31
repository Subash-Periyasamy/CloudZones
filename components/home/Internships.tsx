import { internshipPoints } from "@/lib/site";
import EnquireLink from "../EnquireLink";
import Reveal from "../Reveal";

export default function Internships() {
  return (
    <section className="band" id="internships">
      <Reveal className="wrap split">
        <div>
          <p className="label">Internship Programs</p>
          <h2>Gain Real Project Experience</h2>
          <p className="lead">Apply your knowledge to practical tasks and learn how the IT industry works.</p>
          <EnquireLink className="button primary" interest="Internship Programs">
            Apply for an Internship
          </EnquireLink>
        </div>
        <ul className="ticks">
          {internshipPoints.map((t) => (
            <li key={t}>
              <svg viewBox="0 0 28 28" width="28" height="28" aria-hidden="true">
                <circle cx="14" cy="14" r="14" fill="#ffc226" />
                <path d="M8 14.5l4 4 8-9" fill="none" stroke="#101a3d" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              {t}
            </li>
          ))}
        </ul>
      </Reveal>
    </section>
  );
}
