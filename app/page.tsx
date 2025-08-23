import Hero from "./sections/Hero";
import About from "./sections/About";
import Projects from "./sections/Projects";
import Skills from "./sections/Skills";
import Timeline from "./sections/Timeline";
import Testimonials from "./sections/Testimonials";
import Contact from "./sections/Contact";

export default function Home() {
  return (
    <>
      <Hero
        name="Tanvir Mahtab Rafat"
        title="Frontend Developer & Aspiring Project Lead"
        tagline="Building modern web experiences with React & AI"
      />
      <About />
      <Projects />
      <Skills />
      <Timeline />
      <Testimonials />
      <Contact />
    </>
  );
}
