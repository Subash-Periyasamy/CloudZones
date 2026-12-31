import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Cloud from "@/components/Cloud";
import { leaders } from "@/lib/site";

export const metadata: Metadata = {
  title: "About us",
  description: "The vision, mission, promise and leadership behind CloudZones.",
};

export default function About() {
  return (
    <>
      <section className="page-head">
        <Cloud shape={0} className="head-cloud a" />
        <Cloud shape={1} className="head-cloud b" />
        <div className="wrap">
          <h1>Technology, Training and Growth</h1>
          <p className="lead">
            CloudZones brings IT services and technology education together. We help companies strengthen their products
            and help students build practical, job-ready skills.
          </p>
        </div>
      </section>

      <section className="band">
        <div className="wrap statements">
          <div>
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
          <div>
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
        </div>
      </section>

      <section className="band sun-band promise">
        <div className="wrap split">
          <h2>Our Promise</h2>
          <p className="big">
            We are committed to learning, innovation, integrity and quality in everything we do.
          </p>
        </div>
      </section>

      <section className="band sky" id="leadership">
        <div className="wrap profiles">
          <h2>Leadership</h2>
          {leaders.map((l) => (
            <article key={l.id} id={l.id}>
              <Image src={l.photo} alt={l.alt} width={800} height={1000} />
              <div>
                <h3>{l.name}</h3>
                <p className="role">{l.role}</p>
                {l.bio.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="band night">
        <div className="wrap closing">
          <h2>Have a project in mind or want to join a program?</h2>
          <Link className="button sun" href="/#contact">
            Send us your enquiry
          </Link>
        </div>
      </section>
    </>
  );
}
