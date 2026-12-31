import { courses } from "@/lib/site";
import Arrow from "../Arrow";
import EnquireLink from "../EnquireLink";
import Reveal from "../Reveal";
import { AiArt, CloudArt, CodeArt, DevOpsArt } from "./Art";

const art: Record<string, () => React.ReactNode> = { cloud: CloudArt, devops: DevOpsArt, ai: AiArt, software: CodeArt };

export default function Courses() {
  return (
    <section className="band tint" id="courses">
      <Reveal className="wrap">
        <div className="section-head" data-reveal>
          <div>
            <p className="label">Courses &amp; Training</p>
            <h2>Learn Skills the Industry Needs</h2>
          </div>
          <EnquireLink className="button primary" interest="Courses & Training">
            Enquire About Courses
          </EnquireLink>
        </div>
        <ul className="courses">
          {courses.map((c) => {
            const Art = art[c.id];
            return (
              <li key={c.id} data-reveal>
                <div className="art">
                  <Art />
                </div>
                <h3>{c.name}</h3>
                <p>{c.text}</p>
                <EnquireLink className="text-link" interest="Courses & Training" topic={`the ${c.name} course`}>
                  Ask about this course
                  <span className="sr-only">: {c.name}</span>
                  <Arrow />
                </EnquireLink>
              </li>
            );
          })}
        </ul>
      </Reveal>
    </section>
  );
}
