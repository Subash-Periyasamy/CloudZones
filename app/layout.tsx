import type { Metadata, Viewport } from "next";
import "@fontsource-variable/gabarito";
import "@fontsource-variable/instrument-sans";
import "./globals.css";
import Footer from "@/components/Footer";
import Header from "@/components/Header";

export const metadata: Metadata = {
  title: { default: "CloudZones | IT services and technology training", template: "%s | CloudZones" },
  description:
    "CloudZones builds reliable IT solutions for growing companies and prepares students for technology careers through practical training, internships and real projects.",
};

export const viewport: Viewport = { themeColor: "#ff8a3d" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body>
        <a className="skip" href="#main">
          Skip to content
        </a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
