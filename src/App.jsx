import { useRef } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Experience from "./components/Experience";
import Expertise from "./components/Expertise";
import Projects from "./components/Projects";
import CTA from "./components/CTA";
import Footer from "./components/Footer";

function App() {
  const pageRef = useRef(null);

  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <div ref={pageRef}>
        <Hero />
        <About downloadRef={pageRef} />
        <Experience />
        <Expertise />
        <Projects />
        <CTA />
        <Footer />
      </div>
    </div>
  );
}

export default App;