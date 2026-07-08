'use client'

import { motion } from 'framer-motion'
import { SERVICES } from '@/lib/constants'
import { Reveal } from '../Reveal'
import { HoverGlow } from '../HoverGlow'
import { Link } from 'lucide-react'

interface ServiceCardProps {
  title: string
  description: string
  icon: string
  index: number
}

function ServiceCard({ title, description, icon, index }: ServiceCardProps) {
  const iconMap: Record<string, string> = {
    Palette: '🎨',
    Smartphone: '📱',
    Video: '🎬',
    Motion: '🎞️',
    AI: '🤖',
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1, duration: 0.6 }}
      viewport={{ once: true }}
    >
      <HoverGlow>
        <div className="h-full p-8 rounded-xl border border-border bg-surface-dark hover:bg-surface-dark/80 transition-colors">
          <div className="text-4xl mb-4">{iconMap[icon] || '✨'}</div>
          <h3 className="text-xl font-serif font-semibold text-foreground mb-3">
            {title}
          </h3>
          <p className="text-text-secondary leading-relaxed">
            {description}
          </p>
        </div>
      </HoverGlow>
    </motion.div>
  )
}

export function ServicesSection() {
  return (
    <section id="services" className="relative py-20 md:py-32 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <Reveal direction="up">
            <p className="text-accent-warm text-sm font-medium tracking-widest uppercase mb-4">
              WHAT I OFFER
            </p>
            <h2 className="text-4xl md:text-5xl font-serif font-bold mb-6 text-foreground">
              What I Can Do For You
            </h2>
            <p className="text-text-secondary text-lg max-w-2xl mx-auto">
              I help brands, creators, and businesses stand out with high-quality video editing, creative design, and engaging visual content that drives results.
            </p>
          </Reveal>
        </div>

        {/* Services Grid */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {SERVICES.map((service, index) => (
            <ServiceCard
              key={service.title}
              title={service.title}
              description={service.description}
              icon={service.icon}
              index={index}
            />
          ))}
        </motion.div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <p className="text-text-secondary mb-6">
            Need something unique? Every project is customized to match your brand, audience, and business goals.
          </p>
          {/* <Link href="#contact"> */}
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-3 bg-accent text-background font-semibold rounded-full hover:bg-accent/90 transition-colors"
              onClick={() => window.location.href = '#contact'}
            >
              Let's Work Together
            </motion.button>
          {/* </Link> */}
        </motion.div>
      </div>
    </section>
  )
}
