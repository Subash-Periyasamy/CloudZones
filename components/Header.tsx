"use client";

import { useMotionValueEvent, useScroll } from "motion/react";
import Link from "next/link";
import { useState } from "react";
import { nav } from "@/lib/site";
import Logo from "./Logo";

/** Floating pill. Folds away its links while scrolling down, unfolds when scrolling up. */
export default function Header() {
  const [open, setOpen] = useState(false);
  const [small, setSmall] = useState(false);
  const { scrollY } = useScroll();
  const close = () => setOpen(false);

  useMotionValueEvent(scrollY, "change", (y) => {
    const delta = y - (scrollY.getPrevious() ?? 0);
    if (y < 120) setSmall(false);
    else if (Math.abs(delta) > 3) setSmall(delta > 0);
  });

  return (
    <header className={small && !open ? "header is-small" : "header"} onKeyDown={(e) => e.key === "Escape" && close()}>
      <div className="pill">
        <Link href="/" onClick={close} aria-label="CloudZones home">
          <Logo />
        </Link>
        <nav id="site-nav" className={open ? "nav is-open" : "nav"} aria-label="Main">
          {nav.map((item) => (
            <Link key={item.href} href={item.href} onClick={close}>
              {item.label}
            </Link>
          ))}
          <Link href="/#contact" className="nav-contact-mobile" onClick={close}>
            Contact
          </Link>
        </nav>
        <Link href="/#contact" className="nav-contact" onClick={close}>
          Contact
        </Link>
        <button className="menu-button" aria-expanded={open} aria-controls="site-nav" onClick={() => setOpen(!open)}>
          {open ? "Close" : "Menu"}
        </button>
      </div>
    </header>
  );
}
