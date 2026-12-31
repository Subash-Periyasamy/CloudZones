import Link from "next/link";
import { nav } from "@/lib/site";
import Logo from "./Logo";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap footer-row">
        <div>
          <Logo />
          <p>To empower students and businesses to grow through technology.</p>
        </div>
        <nav aria-label="Footer">
          {[...nav, { href: "/#contact", label: "Contact" }].map((item) => (
            <Link key={item.href} href={item.href}>
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </footer>
  );
}
