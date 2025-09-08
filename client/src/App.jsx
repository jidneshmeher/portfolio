import Navbar from "./components/Navbar"
import Footer from "./components/Footer"
import Hero from "./pages/Hero";
import About from "./pages/About";
import Skills from "./pages/Skills";
import Experience from "./pages/Experience";
import Projects from "./pages/Projects";
import Contact from "./pages/Contact";

function App() {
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
