import React from "react";
import Navbar from "@/components/portfolio/Navbar";
import Hero from "@/components/portfolio/Hero";
import About from "@/components/portfolio/About";
import Skills from "@/components/portfolio/Skills";
import Projects from "@/components/portfolio/Projects";
import Journey from "@/components/portfolio/Journey";
import Contact from "@/components/portfolio/Contact";
import Footer from "@/components/portfolio/Footer";
import { useTheme } from "@/components/portfolio/ThemeContext";

export default function Home() {
  const { theme } = useTheme();

  return (
    <div className={`min-h-screen ${theme.bgPrimary} text-white overflow-x-hidden transition-colors duration-500`}>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Journey />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
