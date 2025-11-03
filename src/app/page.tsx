import Nav from "../components/Nav";
import Hero from "../components/Hero";
import About from "../components/About";
import ProjectCarousel from "../components/ProjectCarousel";
import Footer from "../components/Footer";

export default function Home() {
  return (
    <>
      <Nav />
      <Hero />
      <About />
      <ProjectCarousel />
      <Footer />
    </>
  );
}
