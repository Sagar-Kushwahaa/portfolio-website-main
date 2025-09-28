import React from "react";
import { ThemeProvider } from "./contexts/ThemeContext";
import Navbar from "./Component/Navbar";
import Home from "./Component/Home";
import Particle from "./Component/Particle";
import About from "./Component/About";
import Skills from "./Component/Skills";
import Projects from "./Component/Projects";
import Education from "./Component/Education";
import Contact from "./Component/Contact";
import Footer from "./Component/Footer";

const App = () => {
  return (
    <ThemeProvider>
      <Navbar />
      <Home />
      <About />
      <Skills />
      <Projects />
      <Education />
      <Contact />
      <Footer />
      <Particle />
    </ThemeProvider>
  );
};

export default App;
