'use client'

import { motion, useInView } from 'framer-motion'
import { useRef, useEffect, useState } from 'react'
import { STATS } from '@/lib/constants'
import { Reveal } from '../Reveal'

interface AnimatedNumberProps {
  value: string
  label: string
  index: number
}

function AnimatedNumber({ value, label, index }: AnimatedNumberProps) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.5 })
  const [displayValue, setDisplayValue] = useState('0')

  const numericValue = parseInt(value)
  const hasPlus = value.endsWith('+')
  const isPercentage = value.includes('%')

  useEffect(() => {
    if (!isInView) return

    let startTime: number
    let frameId: number

    const animate = (timestamp: number) => {
      if (!startTime) startTime = timestamp
      const progress = Math.min((timestamp - startTime) / 2000, 1)
      const current = Math.floor(numericValue * progress)
      setDisplayValue(isPercentage ? `${current}%` : current.toString())

      if (progress < 1) {
        frameId = requestAnimationFrame(animate)
      }
    }

    frameId = requestAnimationFrame(animate)
    return () => cancelAnimationFrame(frameId)
  }, [isInView, numericValue, isPercentage])

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1, duration: 0.6 }}
      viewport={{ once: true }}
      className="text-center"
    >
      <div className="text-5xl md:text-6xl font-serif font-bold text-accent-warm mb-2">
        {displayValue}
        {hasPlus && <span className="text-accent-warm">+</span>}
      </div>
      <p className="text-text-secondary text-lg">{label}</p>
    </motion.div>
  )
}

export function StatisticsSection() {
  return (
    <section className="relative py-10 md:py-32 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <Reveal direction="up" className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-serif font-bold mb-6 text-foreground">
            By The Numbers
          </h2>
          <p className="text-text-secondary text-lg max-w-2xl mx-auto">
            Our impact speaks for itself through years of dedicated work and client satisfaction.
          </p>
        </Reveal>

        {/* Statistics Grid */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12"
        >
          {STATS.map((stat, index) => (
            <AnimatedNumber
              key={stat.label}
              value={stat.value}
              label={stat.label}
              index={index}
            />
          ))}
        </motion.div>

        {/* Bottom decorative line */}
        <motion.div
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          transition={{ delay: 0.3, duration: 0.8 }}
          viewport={{ once: true }}
          className="h-px bg-gradient-to-r from-transparent via-accent-warm to-transparent mt-16 origin-left"
        />
      </div>
    </section>
  )
}
