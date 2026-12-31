import Image from "next/image";
import Link from "next/link";
import { leaders } from "@/lib/site";
import Reveal from "../Reveal";

export default function Leadership() {
  return (
    <section className="band" id="leadership">
      <Reveal className="wrap">
        <h2>Leadership</h2>
        <div className="leaders">
          {leaders.map((l) => (
            <article key={l.id}>
              <Image src={l.photo} alt={l.alt} width={800} height={1000} />
              <div>
                <h3>{l.name}</h3>
                <p className="role">{l.role}</p>
                <p>{l.short}</p>
                <Link className="text-link" href={`/about/#${l.id}`}>
                  Read {l.name}’s profile
                </Link>
              </div>
            </article>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
