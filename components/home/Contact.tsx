import { contact } from "@/lib/site";
import ContactForm from "../ContactForm";
import Reveal from "../Reveal";

export default function Contact() {
  return (
    <section className="band tint" id="contact">
      <Reveal className="wrap split">
        <div>
          <p className="label">Contact</p>
          <h2>Let’s Connect</h2>
          <p className="lead">Have a project in mind or want to join a program? Send us your enquiry.</p>
          <dl className="details">
            <div>
              <dt>Phone</dt>
              <dd>
                {contact.phone ? <a href={`tel:${contact.phone.replace(/[^+\d]/g, "")}`}>{contact.phone}</a> : "[Number]"}
              </dd>
            </div>
            <div>
              <dt>Email</dt>
              <dd>{contact.email ? <a href={`mailto:${contact.email}`}>{contact.email}</a> : "[Email address]"}</dd>
            </div>
            <div>
              <dt>Address</dt>
              <dd>{contact.address || "[Office address]"}</dd>
            </div>
          </dl>
        </div>
        <ContactForm />
      </Reveal>
    </section>
  );
}
