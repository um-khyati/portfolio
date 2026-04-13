"use client"

import { Navbar } from "@/components/navbar"
import { Hero } from "@/components/hero"
import { About } from "@/components/about"
import { Education } from "@/components/education"
import { Skills } from "@/components/skills"
import { Projects } from "@/components/projects"
import { OpenSource } from "@/components/open-source"
import { Experience } from "@/components/experience"
import { Certifications } from "@/components/certifications"
import { Contact } from "@/components/contact"
import { Footer } from "@/components/footer"
import { CursorGlow } from "@/components/cursor-glow"

export default function Home() {
  return (
    <main className="relative min-h-screen overflow-hidden">
      {/* Cursor glow effect */}
      <CursorGlow />
      
      {/* Animated gradient background */}
      <div className="fixed inset-0 -z-10">
        <div className="absolute inset-0 bg-gradient-to-br from-background via-secondary/20 to-background animate-gradient" />
        <div className="absolute top-0 -left-4 w-[500px] h-[500px] bg-primary/20 rounded-full mix-blend-screen filter blur-3xl opacity-60 animate-blob" />
        <div className="absolute top-0 -right-4 w-[500px] h-[500px] bg-accent/20 rounded-full mix-blend-screen filter blur-3xl opacity-60 animate-blob animation-delay-2000" />
        <div className="absolute -bottom-8 left-20 w-[450px] h-[450px] bg-primary/15 rounded-full mix-blend-screen filter blur-3xl opacity-50 animate-blob animation-delay-4000" />
        <div className="absolute bottom-40 right-20 w-[350px] h-[350px] bg-accent/15 rounded-full mix-blend-screen filter blur-3xl opacity-40 animate-blob animation-delay-6000" />
        
        {/* Grid pattern overlay */}
        <div 
          className="absolute inset-0 opacity-[0.015]"
          style={{
            backgroundImage: `linear-gradient(var(--primary) 1px, transparent 1px), linear-gradient(90deg, var(--primary) 1px, transparent 1px)`,
            backgroundSize: '60px 60px',
          }}
        />
      </div>
      
      <Navbar />
      <Hero />
      <About />
      <Education />
      <Skills />
      <Projects />
      <OpenSource />
      <Experience />
      <Certifications />
      <Contact />
      <Footer />
    </main>
  )
}
