import Navbar from "./components/Navbar"
import Footer from "./components/Footer"
import Hero from "./pages/Hero";
import About from "./pages/About";
import Skills from "./pages/Skills";
import Experience from "./pages/Experience";
import Projects from "./pages/Projects";
import Contact from "./pages/Contact";
import { gsap } from "gsap";
import { ScrollToPlugin } from "gsap/ScrollToPlugin";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { TextPlugin } from "gsap/TextPlugin";

function App() {

  gsap.registerPlugin(ScrollToPlugin);
  gsap.registerPlugin(ScrollTrigger);
  gsap.registerPlugin(TextPlugin);

  return (
    <>
      <Navbar/>
      <Hero />
      <About />
      <Skills />
      <Experience/>
      <Projects />
      <Contact />
      <Footer/>
    </>
  );
}

export default App;
