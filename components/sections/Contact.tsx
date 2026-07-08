'use client'

import { motion, Variants } from 'framer-motion'
import { CONTACT } from '@/lib/constants'
import { Reveal } from '../Reveal'

export function ContactSection() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: 'easeOut' },
    },
  } as Variants

  return (
    <section id="contact" className="relative py-20 md:py-32 bg-background overflow-hidden">
      {/* Background elements */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-1/2 left-1/4 w-96 h-96 bg-accent-warm/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-accent-cool/5 rounded-full blur-3xl" />
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="text-center"
        >
          {/* Title */}
          <motion.h2
            variants={itemVariants}
            className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold mb-6 text-foreground"
          >
            {CONTACT.title}
          </motion.h2>

          {/* Description */}
          <motion.p
            variants={itemVariants}
            className="text-text-secondary text-lg md:text-xl mb-12 max-w-2xl mx-auto leading-relaxed"
          >
            {CONTACT.description}
          </motion.p>

          {/* Contact Info */}
          <motion.div
            variants={itemVariants}
            className="flex flex-col sm:flex-row items-center justify-center gap-8 mb-12"
          >
            <div className="flex items-center gap-3">
              <a
                href={`mailto:${CONTACT.email}`}
                className="text-lg font-semibold text-foreground hover:text-accent-warm transition-colors"
              >
                <span className="text-2xl">📧</span>
                {CONTACT.email}
              </a>
            </div>
            <div className="hidden sm:block w-px h-12 bg-border" />
            <div className="flex items-center gap-3">
              <a
                href={`tel:${CONTACT.phone}`}
                className="text-lg font-semibold text-foreground hover:text-accent-warm transition-colors"
              >
                <span className="text-2xl">📞</span>
                {CONTACT.phone}
              </a>
            </div>
          </motion.div>

          {/* CTA Buttons */}
          <motion.div
            variants={itemVariants}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-3 bg-accent text-background font-semibold rounded-full hover:bg-accent/90 transition-colors w-full sm:w-auto"
            >
              {CONTACT.cta}
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => { window.open(`tel:${CONTACT.phone}`, '_blank') }}
              className="px-8 py-3 border border-border text-foreground font-semibold rounded-full hover:bg-surface-light transition-colors w-full sm:w-auto"
            >
              Schedule Call
            </motion.button>
          </motion.div>

          {/* Response time */}
          <motion.p
            variants={itemVariants}
            className="text-text-secondary text-sm mt-8"
          >
            We typically respond within 24 hours.
          </motion.p>
        </motion.div>
      </div>
    </section>
  )
}
