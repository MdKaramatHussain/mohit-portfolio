'use client'

import { ReactNode } from 'react'
import { motion } from 'framer-motion'

interface MarqueeProps {
  children: ReactNode
  className?: string
  speed?: number
  direction?: 'left' | 'right'
}

export function Marquee({
  children,
  className = '',
  speed = 20,
  direction = 'left',
}: MarqueeProps) {
  const distance = 500
  const duration = distance / speed

  return (
    <div className={`overflow-hidden ${className}`}>
      <motion.div
        animate={{
          x: direction === 'left' ? [-distance, 0] : [0, -distance],
        }}
        transition={{
          duration,
          repeat: Infinity,
          ease: 'linear',
        }}
        className="flex whitespace-nowrap"
      >
        {children}
        {children}
      </motion.div>
    </div>
  )
}
