"use client";

import type { Interest } from "@/lib/site";

/** Jumps to the contact form with the matching area of interest already chosen. */
export default function EnquireLink({
  interest,
  className,
  children,
}: {
  interest: Interest;
  className: string;
  children: React.ReactNode;
}) {
  return (
    <a
      href="#contact"
      className={className}
      onClick={() => window.dispatchEvent(new CustomEvent("enquire", { detail: interest }))}
    >
      {children}
    </a>
  );
}
