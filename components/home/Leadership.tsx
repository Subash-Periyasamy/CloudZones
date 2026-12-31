import Image from "next/image";
import Link from "next/link";
import { leaders } from "@/lib/site";
import Arrow from "../Arrow";
import Reveal from "../Reveal";

export default function Leadership() {
  return (
    <section className="band" id="leadership">
      <Reveal className="wrap">
        <div className="section-head" data-reveal>
          <h2>Leadership</h2>
        </div>
        <div className="leaders">
          {leaders.map((l) => (
            <article key={l.id}>
              <Image src={l.photo} alt={l.alt} width={800} height={1000} />
              <div data-reveal>
                <h3>{l.name}</h3>
                {l.role && <p className="role">{l.role}</p>}
                <p>{l.short}</p>
                <Link className="text-link" href={`/about/#${l.id}`}>
                  Read profile
                  <span className="sr-only">: {l.name}</span>
                  <Arrow />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
