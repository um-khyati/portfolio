"use client"

import { motion, useInView } from "framer-motion"
import { useRef } from "react"
import { GraduationCap, Code, Database, Calendar, Award, BookOpen } from "lucide-react"

const coursework = ["DSA", "OOP", "OS", "DBMS", "CN"]

const highlights = [
  { icon: Code, label: "Data Structures & Algorithms" },
  { icon: Database, label: "Backend Development" },
  { icon: BookOpen, label: "Scalable Projects" },
]

export function Education() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section id="education" className="py-32 relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-1/2 left-1/4 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] bg-gradient-to-r from-primary/15 to-accent/10 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-4 md:px-6">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="max-w-5xl mx-auto"
        >
          {/* Section Header */}
          <div className="text-center mb-20">
            <motion.span
              initial={{ opacity: 0, scale: 0.9 }}
              animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.9 }}
              transition={{ delay: 0.2 }}
              className="inline-block px-5 py-2 rounded-full text-sm font-medium bg-primary/10 text-primary border border-primary/20 mb-6 backdrop-blur-sm"
            >
              Education
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ delay: 0.3 }}
              className="text-4xl md:text-5xl lg:text-6xl font-bold mb-8 text-balance tracking-tight"
            >
              Academic{" "}
              <span className="bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent bg-[length:200%_auto] animate-gradient">
                Journey
              </span>
            </motion.h2>
          </div>

          {/* Main Education Card */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ delay: 0.4, duration: 0.6 }}
            whileHover={{ y: -8, transition: { duration: 0.3 } }}
            className="relative group"
          >
            {/* Animated gradient border */}
            <div className="absolute -inset-[2px] bg-gradient-to-r from-primary via-accent to-primary rounded-3xl opacity-60 blur-sm group-hover:opacity-100 group-hover:blur-md transition-all duration-500 bg-[length:200%_auto] animate-gradient" />
            
            {/* Card content */}
            <div className="relative rounded-3xl bg-card/80 backdrop-blur-xl border border-border/50 p-8 md:p-10 overflow-hidden">
              {/* Subtle inner glow */}
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              
              <div className="relative z-10">
                {/* Top section with icon and university info */}
                <div className="flex flex-col lg:flex-row lg:items-start gap-8 mb-10">
                  {/* Graduation Cap Icon */}
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={isInView ? { scale: 1 } : { scale: 0 }}
                    transition={{ delay: 0.5, type: "spring", stiffness: 200 }}
                    className="relative shrink-0"
                  >
                    <div className="w-20 h-20 md:w-24 md:h-24 rounded-2xl bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                      <GraduationCap className="w-10 h-10 md:w-12 md:h-12 text-primary" />
                    </div>
                    <div className="absolute inset-0 w-20 h-20 md:w-24 md:h-24 rounded-2xl bg-gradient-to-br from-primary to-accent blur-xl opacity-0 group-hover:opacity-40 transition-opacity duration-500" />
                  </motion.div>

                  {/* University Info */}
                  <div className="flex-1">
                    <motion.h3
                      initial={{ opacity: 0, x: -20 }}
                      animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
                      transition={{ delay: 0.55 }}
                      className="text-2xl md:text-3xl font-bold text-foreground mb-2 group-hover:text-primary transition-colors duration-300"
                    >
                      Graphic Era Deemed To Be University
                    </motion.h3>
                    <motion.p
                      initial={{ opacity: 0, x: -20 }}
                      animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
                      transition={{ delay: 0.6 }}
                      className="text-lg text-muted-foreground mb-1"
                    >
                      Dehradun, Uttarakhand
                    </motion.p>
                    <motion.div
                      initial={{ opacity: 0, x: -20 }}
                      animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
                      transition={{ delay: 0.65 }}
                      className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground"
                    >
                      <span className="flex items-center gap-2">
                        <BookOpen className="w-4 h-4 text-primary" />
                        B.Tech in Computer Science & Engineering
                      </span>
                      <span className="flex items-center gap-2">
                        <Calendar className="w-4 h-4 text-primary" />
                        2024 – 2028
                      </span>
                    </motion.div>
                  </div>

                  {/* CGPA Badge with Progress */}
                  <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
                    transition={{ delay: 0.7, type: "spring" }}
                    className="shrink-0"
                  >
                    <div className="relative p-6 rounded-2xl bg-gradient-to-br from-primary/10 to-accent/10 border border-primary/20">
                      <div className="flex items-center gap-2 mb-3">
                        <Award className="w-5 h-5 text-primary" />
                        <span className="text-sm font-medium text-muted-foreground">CGPA</span>
                      </div>
                      <div className="text-4xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                        8.91
                      </div>
                      {/* Animated Progress Bar */}
                      <div className="mt-3 w-full h-2 rounded-full bg-secondary/50 overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={isInView ? { width: "89.1%" } : { width: 0 }}
                          transition={{ delay: 0.9, duration: 1, ease: "easeOut" }}
                          className="h-full bg-gradient-to-r from-primary to-accent rounded-full"
                        />
                      </div>
                      <p className="text-xs text-muted-foreground mt-2 text-center">out of 10.0</p>
                    </div>
                  </motion.div>
                </div>

                {/* Highlighted Focus Area */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                  transition={{ delay: 0.75 }}
                  className="relative p-6 rounded-2xl bg-gradient-to-r from-primary/10 via-accent/5 to-primary/10 border border-primary/20 mb-8"
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-primary/5 to-accent/5 rounded-2xl animate-pulse opacity-50" />
                  <p className="relative text-lg md:text-xl text-center font-medium text-foreground">
                    <span className="text-primary">Core Focus:</span>{" "}
                    Data Structures & Algorithms using Java, Backend Development, and Scalable Projects
                  </p>
                </motion.div>

                {/* Highlights Icons */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
                  {highlights.map((item, index) => (
                    <motion.div
                      key={item.label}
                      initial={{ opacity: 0, y: 20 }}
                      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                      transition={{ delay: 0.8 + index * 0.1 }}
                      whileHover={{ scale: 1.05, y: -4 }}
                      className="flex items-center gap-3 p-4 rounded-xl bg-secondary/30 border border-border/50 hover:border-primary/30 transition-all duration-300"
                    >
                      <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center">
                        <item.icon className="w-5 h-5 text-primary" />
                      </div>
                      <span className="text-sm font-medium text-foreground">{item.label}</span>
                    </motion.div>
                  ))}
                </div>

                {/* Coursework Tags */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                  transition={{ delay: 0.95 }}
                >
                  <p className="text-sm text-muted-foreground mb-4 font-medium">Key Coursework</p>
                  <div className="flex flex-wrap gap-3">
                    {coursework.map((course, index) => (
                      <motion.span
                        key={course}
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
                        transition={{ delay: 1 + index * 0.05 }}
                        whileHover={{ scale: 1.1, y: -2 }}
                        className="px-4 py-2 rounded-full bg-gradient-to-r from-primary/10 to-accent/10 border border-primary/30 text-sm font-medium text-primary hover:border-primary/50 hover:shadow-lg hover:shadow-primary/20 transition-all duration-300 cursor-default"
                      >
                        {course}
                      </motion.span>
                    ))}
                  </div>
                </motion.div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
