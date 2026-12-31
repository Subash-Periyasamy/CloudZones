import ContactDetails from "../ContactDetails";
import ContactForm from "../ContactForm";
import Reveal from "../Reveal";

export default function Contact() {
  return (
    <section className="band tint" id="contact">
      <Reveal className="wrap split">
        <div data-reveal>
          <p className="label">Contact</p>
          <h2>Let’s Connect</h2>
          <p className="lead">Have a project in mind or want to join a program? Send us your enquiry.</p>
          <ContactDetails />
        </div>
        <ContactForm />
      </Reveal>
    </section>
  );
}
