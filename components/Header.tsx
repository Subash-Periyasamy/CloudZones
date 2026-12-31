"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { nav } from "@/lib/site";
import Logo from "./Logo";

export default function Header() {
  const [open, setOpen] = useState(false);
  const [current, setCurrent] = useState("");
  const pathname = usePathname();
  const close = () => setOpen(false);

  // Marks the menu item for the section crossing the middle of the screen.
  useEffect(() => {
    setCurrent("");
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          const href = `/#${e.target.id}`;
          setCurrent((now) => (e.isIntersecting ? href : now === href ? "" : now));
        }
      },
      { rootMargin: "-50% 0px -50% 0px" },
    );
    document.querySelectorAll("main section[id]").forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, [pathname]);

  return (
    <header className="header" onKeyDown={(e) => e.key === "Escape" && close()}>
      <div className="wrap header-row">
        <Link className="home-link" href="/" onClick={close} aria-label="CloudZones home">
          <Logo />
        </Link>
        <nav id="site-nav" className={open ? "nav is-open" : "nav"} aria-label="Main">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={close}
              aria-current={current === item.href ? "location" : undefined}
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <Link href="/#contact" className="button primary" onClick={close}>
          Contact
        </Link>
        <button className="menu-button" aria-expanded={open} aria-controls="site-nav" onClick={() => setOpen(!open)}>
          {open ? "Close" : "Menu"}
        </button>
      </div>
    </header>
  );
}
