"use client"

import { motion, useInView } from "framer-motion"
import { useRef } from "react"
import { Github, ExternalLink, Cloud, CreditCard, FileText } from "lucide-react"
import { Button } from "@/components/ui/button"
import { TiltCard } from "@/components/tilt-card"

const projects = [
  {
    title: "Cloud-Based Polling Platform",
    description:
      "A secure voting system with authentication and validation. Features real-time results, user management, and containerized deployment for scalability.",
    tech: ["Flask", "SQLite", "Docker", "REST API"],
    icon: Cloud,
    github: "https://github.com/um-khyati",
    gradient: "from-primary/20 to-accent/20",
  },
  {
    title: "Smart Splitwise Expense System",
    description:
      "An intelligent expense tracking application with settlement logic. Simplifies group expenses with automatic debt calculation and balance optimization.",
    tech: ["Flask", "Bootstrap", "SQLite", "Python"],
    icon: CreditCard,
    github: "https://github.com/um-khyati",
    gradient: "from-accent/20 to-primary/20",
  },
  {
    title: "Journal Entry Management System",
    description:
      "A file-based CRUD system built in C. Features efficient data storage, search functionality, and a command-line interface for journal management.",
    tech: ["C", "File I/O", "Data Structures"],
    icon: FileText,
    github: "https://github.com/um-khyati",
    gradient: "from-primary/20 to-accent/20",
  },
]

export function Projects() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section id="projects" className="py-32 relative">
      <div className="container mx-auto px-4 md:px-6">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.6 }}
          className="max-w-5xl mx-auto"
        >
          <div className="text-center mb-20">
            <motion.span
              initial={{ opacity: 0, scale: 0.9 }}
              animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.9 }}
              transition={{ delay: 0.2 }}
              className="inline-block px-5 py-2 rounded-full text-sm font-medium bg-primary/10 text-primary border border-primary/20 mb-6 backdrop-blur-sm"
            >
              Projects
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ delay: 0.3 }}
              className="text-4xl md:text-5xl lg:text-6xl font-bold mb-8 text-balance tracking-tight"
            >
              Featured{" "}
              <span className="bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent bg-[length:200%_auto] animate-gradient">
                Projects
              </span>
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ delay: 0.4 }}
              className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed"
            >
              A selection of projects that showcase my skills in backend development and system design.
            </motion.p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
                transition={{ delay: 0.5 + index * 0.15 }}
              >
                <TiltCard className="h-full">
                  <div className="group relative flex flex-col h-full p-6 rounded-2xl bg-card/60 border border-border/50 backdrop-blur-md hover:border-primary/40 transition-all duration-500">
                    {/* Animated border gradient */}
                    <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-primary/0 via-primary/20 to-accent/0 opacity-0 group-hover:opacity-100 transition-opacity duration-700" style={{ padding: '1px' }}>
                      <div className="absolute inset-[1px] rounded-2xl bg-card/90" />
                    </div>
                    
                    {/* Content wrapper */}
                    <div className="relative z-10 flex flex-col h-full">
                      {/* Icon with enhanced glow */}
                      <div className="relative mb-6">
                        <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${project.gradient} flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}>
                          <project.icon className="h-7 w-7 text-primary" />
                        </div>
                        <div className={`absolute inset-0 w-14 h-14 rounded-xl bg-gradient-to-br ${project.gradient} blur-lg opacity-0 group-hover:opacity-60 transition-opacity duration-500`} />
                      </div>

                      <h3 className="text-xl font-semibold text-foreground mb-3 group-hover:text-primary transition-colors duration-300">
                        {project.title}
                      </h3>
                      
                      <p className="text-muted-foreground text-sm mb-6 flex-grow leading-relaxed">
                        {project.description}
                      </p>

                      {/* Tech stack with hover effects */}
                      <div className="flex flex-wrap gap-2 mb-6">
                        {project.tech.map((tech, techIndex) => (
                          <motion.span
                            key={tech}
                            initial={{ opacity: 0, scale: 0.8 }}
                            animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
                            transition={{ delay: 0.6 + index * 0.1 + techIndex * 0.05 }}
                            className="px-3 py-1 rounded-full bg-secondary/50 border border-border/50 text-xs font-medium text-muted-foreground hover:border-primary/50 hover:text-primary transition-all duration-300"
                          >
                            {tech}
                          </motion.span>
                        ))}
                      </div>

                      {/* Actions with enhanced styling */}
                      <div className="flex items-center gap-3 mt-auto">
                        <Button
                          variant="outline"
                          size="sm"
                          className="border-primary/50 hover:bg-primary/20 hover:border-primary hover:shadow-lg hover:shadow-primary/20 transition-all duration-300"
                          asChild
                        >
                          <a href={project.github} target="_blank" rel="noopener noreferrer">
                            <Github className="h-4 w-4 mr-2" />
                            Code
                          </a>
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          className="text-muted-foreground hover:text-foreground hover:bg-secondary/50"
                          asChild
                        >
                          <a href={project.github} target="_blank" rel="noopener noreferrer">
                            <ExternalLink className="h-4 w-4 mr-2" />
                            Demo
                          </a>
                        </Button>
                      </div>
                    </div>
                  </div>
                </TiltCard>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
