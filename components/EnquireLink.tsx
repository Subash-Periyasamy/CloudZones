"use client";

import type { Interest } from "@/lib/site";

export type Enquiry = { interest: Interest; topic?: string };

/** Jumps to the contact form with the interest chosen and, given a topic, the message started. */
export default function EnquireLink({
  interest,
  topic,
  className,
  children,
}: Enquiry & { className?: string; children: React.ReactNode }) {
  return (
    <a
      href="#contact"
      className={className}
      onClick={() => window.dispatchEvent(new CustomEvent<Enquiry>("enquire", { detail: { interest, topic } }))}
    >
      {children}
    </a>
  );
}
