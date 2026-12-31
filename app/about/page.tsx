import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Reveal from "@/components/Reveal";
import { leaders } from "@/lib/site";

export const metadata: Metadata = {
  title: "About Us",
  description: "The vision, mission, promise and leadership behind CloudZones.",
};

export default function About() {
  return (
    <>
      <section className="page-head">
        <div className="wrap">
          <h1>Technology, Training and Growth</h1>
          <p className="lead">
            CloudZones brings IT services and technology education together. We help companies strengthen their products
            and help students build practical, job-ready skills.
          </p>
        </div>
      </section>

      <section className="band">
        <Reveal className="wrap statements">
          <div className="split" data-reveal>
            <h2>Our Vision</h2>
            <div>
              <p className="big">To empower students and businesses to grow through technology.</p>
              <p>
                We aspire to be a trusted partner where learners build confident careers and organisations turn ideas
                into meaningful solutions. Through innovation and continuous learning, we aim to help shape a skilled,
                future-ready community.
              </p>
            </div>
          </div>
          <div className="split" data-reveal>
            <h2>Our Mission</h2>
            <div>
              <p className="big">To deliver practical training and dependable IT solutions that create real value.</p>
              <p>
                We equip students with industry-relevant skills through hands-on learning, mentorship and real projects.
                For businesses, we provide quality technology services that improve products, strengthen operations and
                support sustainable growth.
              </p>
            </div>
          </div>
        </Reveal>
      </section>

      <section className="band tint">
        <Reveal className="wrap split">
          <h2 data-reveal>Our Promise</h2>
          <p className="big" data-reveal>
            We are committed to learning, innovation, integrity and quality in everything we do.
          </p>
        </Reveal>
      </section>

      <section className="band" id="leadership">
        <Reveal className="wrap profiles">
          <h2 data-reveal>Leadership</h2>
          {leaders.map((l) => (
            <article key={l.id} id={l.id}>
              <Image src={l.photo} alt={l.alt} width={800} height={1000} />
              <div data-reveal>
                <h3>{l.name}</h3>
                {l.role && <p className="role">{l.role}</p>}
                {l.bio.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
            </article>
          ))}
        </Reveal>
      </section>

      <section className="band tint">
        <Reveal className="wrap closing">
          <h2 data-reveal>Have a project in mind or want to join a program?</h2>
          <Link className="button primary" href="/#contact">
            Send us your enquiry
          </Link>
        </Reveal>
      </section>
    </>
  );
}
