'use client'

import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'

interface Position {
  x: number
  y: number
}

export function AnimatedCursor() {
  const [mousePosition, setMousePosition] = useState<Position>({ x: 0, y: 0 })
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const handleMouseMove = (event: MouseEvent) => {
      setMousePosition({ x: event.clientX, y: event.clientY })
      setIsVisible(true)
    }

    const handleMouseLeave = () => {
      setIsVisible(false)
    }

    window.addEventListener('mousemove', handleMouseMove)
    document.addEventListener('mouseleave', handleMouseLeave)

    return () => {
      window.removeEventListener('mousemove', handleMouseMove)
      document.removeEventListener('mouseleave', handleMouseLeave)
    }
  }, [])

  // Hide on mobile devices
  if (typeof window !== 'undefined' && window.matchMedia('(max-width: 768px)').matches) {
    return null
  }

  return (
    <>
      {/* Main cursor */}
      <motion.div
        className="pointer-events-none fixed z-50 w-3 h-3 bg-accent rounded-full mix-blend-screen"
        animate={{
          x: mousePosition.x - 6,
          y: mousePosition.y - 6,
        }}
        transition={{
          type: 'spring',
          stiffness: 500,
          damping: 28,
          mass: 0.5,
        }}
        style={{ opacity: isVisible ? 0.8 : 0 }}
      />

      {/* Outer ring */}
      <motion.div
        className="pointer-events-none fixed z-40 w-8 h-8 border border-accent rounded-full mix-blend-screen"
        animate={{
          x: mousePosition.x - 16,
          y: mousePosition.y - 16,
        }}
        transition={{
          type: 'spring',
          stiffness: 100,
          damping: 30,
          mass: 0.7,
        }}
        style={{ opacity: isVisible ? 0.5 : 0 }}
      />
    </>
  )
}
