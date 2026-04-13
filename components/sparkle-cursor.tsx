"use client"

import { useEffect, useState, useCallback } from "react"
import { motion, AnimatePresence } from "framer-motion"

interface Sparkle {
  id: number
  x: number
  y: number
  size: number
  color: string
}

const colors = [
  "rgb(168, 85, 247)", // purple
  "rgb(99, 102, 241)", // indigo
  "rgb(236, 72, 153)", // pink
  "rgb(255, 255, 255)", // white
]

export function SparkleCursor() {
  const [sparkles, setSparkles] = useState<Sparkle[]>([])
  const [isMobile, setIsMobile] = useState(false)

  useEffect(() => {
    // Check if mobile
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768 || 'ontouchstart' in window)
    }
    checkMobile()
    window.addEventListener("resize", checkMobile)
    return () => window.removeEventListener("resize", checkMobile)
  }, [])

  const createSparkle = useCallback((x: number, y: number): Sparkle => {
    return {
      id: Date.now() + Math.random(),
      x: x + (Math.random() - 0.5) * 30,
      y: y + (Math.random() - 0.5) * 30,
      size: Math.random() * 8 + 4,
      color: colors[Math.floor(Math.random() * colors.length)],
    }
  }, [])

  useEffect(() => {
    if (isMobile) return

    let lastTime = 0
    const throttleMs = 50

    const handleMouseMove = (e: MouseEvent) => {
      const now = Date.now()
      if (now - lastTime < throttleMs) return
      lastTime = now

      // Create 1-2 sparkles per movement
      const newSparkles = Array.from({ length: Math.floor(Math.random() * 2) + 1 }, () =>
        createSparkle(e.clientX, e.clientY)
      )

      setSparkles((prev) => [...prev.slice(-20), ...newSparkles])
    }

    window.addEventListener("mousemove", handleMouseMove)
    return () => window.removeEventListener("mousemove", handleMouseMove)
  }, [isMobile, createSparkle])

  // Clean up old sparkles
  useEffect(() => {
    if (sparkles.length === 0) return

    const timeout = setTimeout(() => {
      setSparkles((prev) => prev.slice(1))
    }, 600)

    return () => clearTimeout(timeout)
  }, [sparkles])

  if (isMobile) return null

  return (
    <div className="fixed inset-0 pointer-events-none z-[9999]">
      <AnimatePresence>
        {sparkles.map((sparkle) => (
          <motion.div
            key={sparkle.id}
            initial={{ 
              opacity: 1, 
              scale: 0,
              x: sparkle.x,
              y: sparkle.y,
            }}
            animate={{ 
              opacity: 0, 
              scale: 1,
              y: sparkle.y - 20,
            }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="absolute"
            style={{
              width: sparkle.size,
              height: sparkle.size,
              left: 0,
              top: 0,
            }}
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              className="w-full h-full"
              style={{ filter: `drop-shadow(0 0 4px ${sparkle.color})` }}
            >
              <path
                d="M12 0L14.59 9.41L24 12L14.59 14.59L12 24L9.41 14.59L0 12L9.41 9.41L12 0Z"
                fill={sparkle.color}
              />
            </svg>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  )
}
