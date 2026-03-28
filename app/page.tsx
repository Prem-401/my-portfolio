"use client";
import Projects from "./components/projects";
import Hero from "./components/Hero";
import Navbar from "./components/Navbar";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import BackgroundGlow from "./components/BackgoundGlow";
import ParticlesBackground from "./components/ParticlesBackground";
import Skills from "./components/skills";
import Contact from "./components/contact";
import About from "./components/About";
import Experience from "./components/Experience";

const skills = [
  "Java",
  "Web & Mobile Apps",
  "Machine Learning",
  "Cybersecurity",
  "Full Stack Development"
];

export default function Home() {
  const [currentSkill, setCurrentSkill] = useState(skills[0]);

  useEffect(() => {
    let index = 0;
    const interval = setInterval(() => {
      index = (index + 1) % skills.length;
      setCurrentSkill(skills[index]);
    }, 2000); // Change skill every 2 seconds
    return () => clearInterval(interval);
  }, []);


  return (
    <main className="relative ">
      <ParticlesBackground />
      <BackgroundGlow />
      <Navbar />
      <Hero currentSkill={currentSkill} />
      <About />
      <Projects />
      <Skills />
      <Experience />
      <Contact />

    </main>
  );
}
