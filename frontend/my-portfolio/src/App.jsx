import Preloader from "./components/Preloader";
import MotionLayer from "./components/MotionLayer";
import Cursor from "./components/Cursor";
import NavPill from "./components/NavPill";
import Hero from "./components/Hero";
import About from "./components/About";
import FeaturedProduct from "./components/FeaturedProduct";
import Projects from "./components/Projects";
import Experience from "./components/Experience";
import Expertise from "./components/Expertise";
import Reviews from "./components/Reviews";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

export default function App() {
  return (
    <>
      {/* Preloader must come before MotionLayer: its effect marks the page as loading first. */}
      <Preloader />
      <MotionLayer />
      <Cursor />
      <NavPill />
      <main>
        <Hero />
        <About />
        <FeaturedProduct />
        <Projects />
        <Experience />
        <Expertise />
        <Reviews />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
