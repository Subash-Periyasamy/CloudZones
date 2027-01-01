import Image from "next/image";
import { photos } from "@/lib/site";
import Reveal from "../Reveal";

export default function Gallery() {
  return (
    <section className="band">
      <Reveal className="wrap">
        <div className="section-head" data-reveal>
          <h2>Our Training in Action</h2>
        </div>
        <div className="gallery">
          {photos.map((p) => (
            <Image
              key={p.src}
              className="photo"
              src={p.src}
              alt={p.alt}
              width={p.width}
              height={p.height}
              style={{ objectPosition: p.focus }}
            />
          ))}
        </div>
      </Reveal>
    </section>
  );
}
