"use client";

import { useEffect, useState } from "react";
import { contact, formEndpoint, interests } from "@/lib/site";
import type { Enquiry } from "./EnquireLink";

type Status = "idle" | "sending" | "sent" | "mail" | "error" | "unconfigured";

const messages: Record<Status, string> = {
  idle: "",
  sending: "",
  sent: "Thank you. Your enquiry has been sent.",
  mail: "Your email app should now be open with the enquiry filled in. Press send there to finish.",
  error: "Your enquiry could not be sent. Check your connection and try again.",
  unconfigured: "Online enquiries are not open yet, so this was not sent.",
};

export default function ContactForm() {
  const [interest, setInterest] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<Status>("idle");

  useEffect(() => {
    const choose = (e: Event) => {
      const { interest, topic } = (e as CustomEvent<Enquiry>).detail;
      setInterest(interest);
      // Replaces only an untouched starter message, never what the visitor typed.
      setMessage((now) => {
        if (now && !/^I would like to know more about [^.]*\.$/.test(now)) return now;
        return topic ? `I would like to know more about ${topic}.` : "";
      });
    };
    window.addEventListener("enquire", choose);
    return () => window.removeEventListener("enquire", choose);
  }, []);

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);

    if (formEndpoint) {
      setStatus("sending");
      try {
        const res = await fetch(formEndpoint, { method: "POST", body: data, headers: { Accept: "application/json" } });
        if (!res.ok) throw new Error(String(res.status));
        form.reset();
        setInterest("");
        setMessage("");
        setStatus("sent");
      } catch {
        setStatus("error");
      }
      return;
    }

    if (contact.email) {
      const body = [
        `Name: ${data.get("name")}`,
        `Email: ${data.get("email")}`,
        `Phone: ${data.get("phone")}`,
        "",
        String(data.get("message")),
      ].join("\n");
      const subject = `Enquiry: ${data.get("interest")}`;
      window.location.href = `mailto:${contact.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      setStatus("mail");
      return;
    }

    setStatus("unconfigured");
  }

  return (
    <form className="form" onSubmit={submit}>
      <label className="full">
        Name
        <input name="name" autoComplete="name" required />
      </label>
      <label>
        Email
        <input name="email" type="email" autoComplete="email" required />
      </label>
      <label>
        Phone
        <input name="phone" type="tel" autoComplete="tel" required />
      </label>
      <fieldset className="full">
        <legend>Area of interest</legend>
        <div className="chips">
          {interests.map((i) => (
            <label key={i}>
              <input
                type="radio"
                name="interest"
                value={i}
                required
                checked={interest === i}
                onChange={() => setInterest(i)}
              />
              {i}
            </label>
          ))}
        </div>
      </fieldset>
      <label className="full">
        Message
        <textarea name="message" rows={4} required value={message} onChange={(e) => setMessage(e.target.value)} />
      </label>
      <button className="button primary" disabled={status === "sending"}>
        {status === "sending" ? "Sending…" : "Send Enquiry"}
      </button>
      <p className="form-status" role="status">
        {messages[status]}
      </p>
    </form>
  );
}
