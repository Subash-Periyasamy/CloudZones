import Link from "next/link";
import { courses } from "@/lib/site";
import Logo from "./Logo";

const groups = [
  { name: "Courses", links: courses.map((c) => ({ href: "/#courses", label: c.name })) },
  {
    name: "CloudZones",
    links: [
      { href: "/about/", label: "About Us" },
      { href: "/#internships", label: "Internships" },
      { href: "/#services", label: "Services" },
      { href: "/#contact", label: "Contact" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="footer navy">
      <div className="wrap">
        <div className="footer-row">
          <div>
            <Logo />
            <p>To empower students and businesses to grow through technology.</p>
          </div>
          <nav aria-label="Footer">
            {groups.map((g) => (
              <div key={g.name}>
                <h2>{g.name}</h2>
                <ul>
                  {g.links.map((l) => (
                    <li key={l.label}>
                      <Link href={l.href}>{l.label}</Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>
        <p className="copyright">© {new Date().getFullYear()} CloudZones</p>
      </div>
    </footer>
  );
}
