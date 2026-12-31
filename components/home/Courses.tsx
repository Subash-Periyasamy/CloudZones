import { courses } from "@/lib/site";
import EnquireLink from "../EnquireLink";
import Reveal from "../Reveal";
import { AiArt, CloudArt, CodeArt, DevOpsArt } from "./Art";

const art: Record<string, () => React.ReactNode> = { cloud: CloudArt, devops: DevOpsArt, ai: AiArt, software: CodeArt };

export default function Courses() {
  return (
    <section className="band tint" id="courses">
      <Reveal className="wrap">
        <div className="section-head">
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
              <li key={c.id}>
                <Art />
                <div>
                  <h3>{c.name}</h3>
                  <p>{c.text}</p>
                </div>
              </li>
            );
          })}
        </ul>
      </Reveal>
    </section>
  );
}
