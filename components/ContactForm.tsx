"use client";

import { useEffect, useState } from "react";
import Plane from "./Plane";
import { contact, formEndpoint, interests } from "@/lib/site";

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
  const [status, setStatus] = useState<Status>("idle");

  useEffect(() => {
    const choose = (e: Event) => setInterest((e as CustomEvent<string>).detail);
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
      <label className="full">
        Area of interest
        <select name="interest" required value={interest} onChange={(e) => setInterest(e.target.value)}>
          <option value="" disabled>
            Choose one
          </option>
          {interests.map((i) => (
            <option key={i}>{i}</option>
          ))}
        </select>
      </label>
      <label className="full">
        Message
        <textarea name="message" rows={5} required />
      </label>
      <button className="button blue" disabled={status === "sending"}>
        {status === "sending" ? "Sending…" : "Send Enquiry"}
      </button>
      <p className="form-status" role="status">
        {messages[status]}
      </p>
      {status === "sent" && (
        <svg className="sent-plane" viewBox="-40 -40 80 80" aria-hidden="true">
          <Plane />
        </svg>
      )}
    </form>
  );
}
