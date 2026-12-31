import Image from "next/image";
import Link from "next/link";
import ContactForm from "@/components/ContactForm";
import EnquireLink from "@/components/EnquireLink";
import { contact, courses, highlights, internshipPoints, leaders, services, zones } from "@/lib/site";

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="wrap hero-grid">
          <div className="hero-copy">
            <h1>Build Your Future With CloudZones</h1>
            <p className="lead">
              We build reliable IT solutions for growing companies and prepare students for technology careers through
              practical training, internships and real projects.
            </p>
            <div className="actions">
              <a className="button sun" href="#courses">
                Explore Programs
              </a>
              <a className="button outline" href="#services">
                Explore Services
              </a>
            </div>
          </div>
          {/* The cloud: one bar per field, each linking to its course and its service. */}
          <ul className="cloud" aria-label="Our fields">
            {zones.map((z) => (
              <li key={z.id}>
                <strong>{z.name}</strong>
                <span>
                  <a href={`#course-${z.id}`} aria-label={`${z.name} course`}>
                    Course
                  </a>
                  <a href={`#service-${z.id}`} aria-label={`${z.name} service`}>
                    Service
                  </a>
                </span>
              </li>
            ))}
          </ul>
        </div>
        <ul className="wrap highlights">
          {highlights.map((h) => (
            <li key={h.label}>
              <strong>{h.figure}</strong> {h.label}
            </li>
          ))}
        </ul>
      </section>

      <section className="band" id="about">
        <div className="wrap split">
          <div>
            <p className="section-name">About us</p>
            <h2>Technology, Training and Growth</h2>
          </div>
          <div>
            <p className="big">
              CloudZones brings IT services and technology education together. We help companies strengthen their
              products and help students build practical, job-ready skills.
            </p>
            <dl className="aims">
              <div>
                <dt>Our Vision</dt>
                <dd>To empower students and businesses to grow through technology.</dd>
              </div>
              <div>
                <dt>Our Mission</dt>
                <dd>To deliver practical training and dependable IT solutions that create real value.</dd>
              </div>
            </dl>
            <Link className="text-link" href="/about/">
              Read more about CloudZones
            </Link>
          </div>
        </div>
      </section>

      <section className="band sky" id="leadership">
        <div className="wrap">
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
        </div>
      </section>

      <section className="band sun-band" id="internships">
        <div className="wrap split">
          <div>
            <p className="section-name">Internship programs</p>
            <h2>Gain Real Project Experience</h2>
            <p className="lead">Apply your knowledge to practical tasks and learn how the IT industry works.</p>
            <EnquireLink className="button ink" interest="Internship programs">
              Apply for an Internship
            </EnquireLink>
          </div>
          <ul className="points">
            {internshipPoints.map((p) => (
              <li key={p}>{p}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="band" id="courses">
        <div className="wrap">
          <p className="section-name">Courses and training</p>
          <h2>Learn Skills the Industry Needs</h2>
          <ul className="courses">
            {courses.map((c) => (
              <li key={c.id} id={`course-${c.id}`}>
                <h3>{c.name}</h3>
                <p>{c.text}</p>
              </li>
            ))}
          </ul>
          <EnquireLink className="button blue" interest="Courses and training">
            Enquire About Courses
          </EnquireLink>
        </div>
      </section>

      <section className="band night" id="services">
        <div className="wrap">
          <p className="section-name">Services</p>
          <h2>IT Solutions for Your Business</h2>
          <ul className="services">
            {services.map((s) => (
              <li key={s.id} id={`service-${s.id}`}>
                <h3>{s.name}</h3>
                <p>{s.text}</p>
              </li>
            ))}
          </ul>
          <EnquireLink className="button sun" interest="IT services">
            Discuss Your Project
          </EnquireLink>
        </div>
      </section>

      <section className="band sky" id="contact">
        <div className="wrap split contact">
          <div>
            <p className="section-name">Contact</p>
            <h2>Let’s Connect</h2>
            <p className="lead">Have a project in mind or want to join a program? Send us your enquiry.</p>
            <dl className="details">
              <div>
                <dt>Phone</dt>
                <dd>
                  {contact.phone ? (
                    <a href={`tel:${contact.phone.replace(/[^+\d]/g, "")}`}>{contact.phone}</a>
                  ) : (
                    "[Number]"
                  )}
                </dd>
              </div>
              <div>
                <dt>Email</dt>
                <dd>
                  {contact.email ? <a href={`mailto:${contact.email}`}>{contact.email}</a> : "[Email address]"}
                </dd>
              </div>
              <div>
                <dt>Address</dt>
                <dd>{contact.address || "[Office address]"}</dd>
              </div>
            </dl>
          </div>
          <ContactForm />
        </div>
      </section>
    </>
  );
}
