"use client";

import Hero from "@/components/hero";
import About from "@/components/about";
import Contact from "@/components/contact";
import Projects from "@/components/projects";
import Services from "@/components/services";

export default function Home() {
  return (
    <main className="min-h-screen bg-white dark:bg-gray-900 transition-colors duration-300">
      <Hero />
      <About />
      <Projects />
      <Services />
      <Contact />
    </main>
  );
}
