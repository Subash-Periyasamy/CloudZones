import About from "@/components/home/About";
import Contact from "@/components/home/Contact";
import Courses from "@/components/home/Courses";
import Hero from "@/components/home/Hero";
import Highlights from "@/components/home/Highlights";
import Internships from "@/components/home/Internships";
import Leadership from "@/components/home/Leadership";
import Services from "@/components/home/Services";
import Sky from "@/components/home/Sky";

/** Scrolling the home page is a flight: sunrise, clouds, blue sky, night, stars. */
export default function Home() {
  return (
    <div className="home">
      <Sky />
      <Hero />
      <Highlights />
      <About />
      <Courses />
      <Internships />
      <Services />
      <Leadership />
      <Contact />
    </div>
  );
}
