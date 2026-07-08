'use client'

import { ReactNode } from 'react'
import { motion } from 'framer-motion'

interface HoverGlowProps {
  children: ReactNode
  className?: string
  intensity?: 'low' | 'medium' | 'high'
}

export function HoverGlow({
  children,
  className = '',
  intensity = 'medium',
}: HoverGlowProps) {
  const intensityMap = {
    low: '0 0 15px rgba(232, 230, 225, 0.15)',
    medium: '0 0 25px rgba(232, 230, 225, 0.25)',
    high: '0 0 40px rgba(232, 230, 225, 0.35)',
  }

  return (
    <motion.div
      className={className}
      whileHover={{
        boxShadow: intensityMap[intensity],
        transition: { duration: 0.3 },
      }}
    >
      {children}
    </motion.div>
  )
}
