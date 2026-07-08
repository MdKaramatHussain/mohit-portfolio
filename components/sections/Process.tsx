'use client'

import { motion } from 'framer-motion'
import { PROCESS_STEPS } from '@/lib/constants'
import { Reveal } from '../Reveal'

export function ProcessSection() {
  return (
    <section className="relative py-20 md:py-32 bg-surface-light">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <Reveal direction="up">
            <h2 className="text-4xl md:text-5xl font-serif font-bold mb-6 text-foreground">
              Our Process
            </h2>
            <p className="text-text-secondary text-lg max-w-2xl mx-auto">
              A strategic approach to deliver exceptional results at every stage.
            </p>
          </Reveal>
        </div>

        {/* Timeline */}
        <div className="space-y-8">
          {PROCESS_STEPS.map((step, index) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              viewport={{ once: true }}
              className={`flex items-start gap-6 md:gap-12 ${
                index % 2 === 1 ? 'md:flex-row-reverse' : ''
              }`}
            >
              {/* Step Number */}
              <div className="flex-shrink-0">
                <motion.div
                  whileInView={{ scale: [1, 1.1, 1] }}
                  transition={{ delay: 0.3 }}
                  viewport={{ once: true }}
                  className="w-16 h-16 md:w-20 md:h-20 rounded-full border-2 border-accent-warm bg-background flex items-center justify-center"
                >
                  <span className="text-2xl md:text-3xl font-serif font-bold text-accent-warm">
                    {step.number}
                  </span>
                </motion.div>

                {/* Vertical line */}
                {index < PROCESS_STEPS.length - 1 && (
                  <div className="w-0.5 h-24 md:h-32 bg-gradient-to-b from-accent-warm to-transparent mx-auto mt-4" />
                )}
              </div>

              {/* Content */}
              <div className="flex-1 pt-2">
                <h3 className="text-2xl md:text-3xl font-serif font-bold text-foreground mb-3">
                  {step.title}
                </h3>
                <p className="text-text-secondary leading-relaxed text-lg">
                  {step.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          viewport={{ once: true }}
          className="text-center mt-16 pt-12 border-t border-border"
        >
          <p className="text-text-secondary text-lg mb-6">
            Ready to start your transformation?
          </p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-8 py-3 border border-accent text-accent font-semibold rounded-full hover:bg-accent hover:text-background transition-all"
          >
            Get Started Today
          </motion.button>
        </motion.div>
      </div>
    </section>
  )
}
