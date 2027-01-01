import About from "@/components/home/About";
import Contact from "@/components/home/Contact";
import Courses from "@/components/home/Courses";
import Gallery from "@/components/home/Gallery";
import Hero from "@/components/home/Hero";
import Internships from "@/components/home/Internships";
import Leadership from "@/components/home/Leadership";
import Services from "@/components/home/Services";
import YouTube from "@/components/home/YouTube";

export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <Courses />
      <Gallery />
      <Internships />
      <YouTube />
      <Services />
      <Leadership />
      <Contact />
    </>
  );
}
