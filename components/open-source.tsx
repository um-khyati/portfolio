"use client"

import { motion, useInView } from "framer-motion"
import { useRef } from "react"
import { GitPullRequest, Bug, GitBranch, Github, Star } from "lucide-react"
import { Button } from "@/components/ui/button"

const contributions = [
  {
    icon: GitPullRequest,
    value: "10+",
    label: "PRs Merged",
  },
  {
    icon: Bug,
    value: "15+",
    label: "Issues Solved",
  },
  {
    icon: GitBranch,
    value: "5+",
    label: "Repositories",
  },
  {
    icon: Star,
    value: "GSSoC",
    label: "Contributor",
  },
]

const recentContributions = [
  {
    repo: "awesome-project",
    pr: "Add authentication middleware",
    status: "merged",
    date: "2024",
  },
  {
    repo: "open-source-toolkit",
    pr: "Fix pagination bug in API",
    status: "merged",
    date: "2024",
  },
  {
    repo: "community-platform",
    pr: "Implement rate limiting",
    status: "merged",
    date: "2024",
  },
]

export function OpenSource() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section id="opensource" className="py-32 relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[500px] bg-gradient-to-r from-primary/10 via-accent/10 to-primary/10 rounded-full blur-3xl animate-pulse" />
      </div>

      <div className="container mx-auto px-4 md:px-6">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="max-w-5xl mx-auto"
        >
          <div className="text-center mb-20">
            <motion.span
              initial={{ opacity: 0, scale: 0.9 }}
              animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.9 }}
              transition={{ delay: 0.2 }}
              className="inline-block px-5 py-2 rounded-full text-sm font-medium bg-gradient-to-r from-primary/20 to-accent/20 text-primary border border-primary/30 mb-6 backdrop-blur-sm"
            >
              Open Source
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ delay: 0.3 }}
              className="text-4xl md:text-5xl lg:text-6xl font-bold mb-8 text-balance tracking-tight"
            >
              GSSoC{" "}
              <span className="bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent bg-[length:200%_auto] animate-gradient">
                Contributions
              </span>
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ delay: 0.4 }}
              className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed"
            >
              Contributing to the open source community and collaborating with developers worldwide.
            </motion.p>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12">
            {contributions.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
                transition={{ delay: 0.5 + index * 0.1 }}
                className="relative group"
              >
                <div className="p-6 rounded-2xl bg-card/50 border border-border/50 backdrop-blur-sm hover:border-primary/30 transition-all duration-300 text-center">
                  {/* Glow */}
                  <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-primary/10 to-accent/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-10 blur-xl" />
                  
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                    <stat.icon className="h-6 w-6 text-primary" />
                  </div>
                  <div className="text-2xl font-bold text-foreground mb-1">{stat.value}</div>
                  <div className="text-sm text-muted-foreground">{stat.label}</div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Timeline */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ delay: 0.7 }}
            className="relative p-6 rounded-2xl bg-card/50 border border-border/50 backdrop-blur-sm"
          >
            <h3 className="text-xl font-semibold text-foreground mb-6">Recent Contributions</h3>
            
            <div className="space-y-4">
              {recentContributions.map((contribution, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
                  transition={{ delay: 0.8 + index * 0.1 }}
                  className="flex items-center gap-4 p-4 rounded-xl bg-secondary/30 border border-border/30 hover:border-primary/30 transition-all duration-300"
                >
                  <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center shrink-0">
                    <GitPullRequest className="h-5 w-5 text-primary" />
                  </div>
                  <div className="flex-grow min-w-0">
                    <p className="font-medium text-foreground truncate">{contribution.pr}</p>
                    <p className="text-sm text-muted-foreground">{contribution.repo}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="px-2 py-1 rounded-full bg-green-500/20 text-green-400 text-xs font-medium capitalize">
                      {contribution.status}
                    </span>
                    <span className="text-xs text-muted-foreground">{contribution.date}</span>
                  </div>
                </motion.div>
              ))}
            </div>

            <div className="mt-6 text-center">
              <Button
                variant="outline"
                className="border-primary/50 hover:bg-primary/10 hover:border-primary transition-all duration-300"
                asChild
              >
                <a href="https://github.com/um-khyati" target="_blank" rel="noopener noreferrer">
                  <Github className="h-4 w-4 mr-2" />
                  View All on GitHub
                </a>
              </Button>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
