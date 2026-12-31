import About from "@/components/home/About";
import Contact from "@/components/home/Contact";
import Courses from "@/components/home/Courses";
import Hero from "@/components/home/Hero";
import Highlights from "@/components/home/Highlights";
import Internships from "@/components/home/Internships";
import Leadership from "@/components/home/Leadership";
import Services from "@/components/home/Services";

export default function Home() {
  return (
    <>
      <Hero />
      <Highlights />
      <About />
      <Leadership />
      <Internships />
      <Courses />
      <Services />
      <Contact />
    </>
  );
}
