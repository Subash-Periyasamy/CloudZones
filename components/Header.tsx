"use client";

import Link from "next/link";
import { useState } from "react";
import { nav } from "@/lib/site";
import Logo from "./Logo";

export default function Header() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <header className="header" onKeyDown={(e) => e.key === "Escape" && close()}>
      <div className="wrap header-row">
        <Link href="/" onClick={close} aria-label="CloudZones home">
          <Logo />
        </Link>
        <nav id="site-nav" className={open ? "nav is-open" : "nav"} aria-label="Main">
          {nav.map((item) => (
            <Link key={item.href} href={item.href} onClick={close}>
              {item.label}
            </Link>
          ))}
          <Link href="/#contact" className="button primary" onClick={close}>
            Contact
          </Link>
        </nav>
        <button className="menu-button" aria-expanded={open} aria-controls="site-nav" onClick={() => setOpen(!open)}>
          {open ? "Close" : "Menu"}
        </button>
      </div>
    </header>
  );
}
