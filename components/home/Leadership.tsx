import Image from "next/image";
import Link from "next/link";
import { leaders } from "@/lib/site";
import Reveal from "../Reveal";

export default function Leadership() {
  return (
    <section className="band tint" id="leadership">
      <Reveal className="wrap">
        <h2>Leadership</h2>
        <div className="leaders">
          {leaders.map((l) => (
            <article key={l.id}>
              <Image src={l.photo} alt={l.alt} width={800} height={1000} />
              <div>
                <h3>
                  <Link href={`/about/#${l.id}`}>{l.name}</Link>
                </h3>
                {l.role && <p className="role">{l.role}</p>}
                <p>{l.short}</p>
              </div>
            </article>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
