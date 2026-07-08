'use client'

import { motion } from 'framer-motion'
import { ABOUT } from '@/lib/constants'
import { Reveal } from '../Reveal'
import Image from 'next/image'

export function AboutSection() {
  const highlightVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: (index: number) => ({
      opacity: 1,
      x: 0,
      transition: {
        delay: 0.1 * index,
        duration: 0.6,
        ease: 'easeOut',
      },
    }),
  }

  return (
    <section id="studio" className="relative py-10 md:py-20 bg-surface-light">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left: Content */}
          <Reveal direction="left">
            <div>
              {/* <p className="text-accent-warm text-sm font-medium tracking-widest uppercase mb-4">
                {ABOUT.subtitle}
              </p> */}
              <h2 className="text-4xl md:text-4xl font-serif font-bold mb-6 text-foreground leading-tight">
                {ABOUT.title}
              </h2>
              {
                ABOUT.description.map(d => (<p key={d} className="text-text-secondary text-lg leading-relaxed mb-6">
                  {d}
                </p>))
              }


              {/* Highlights */}
              {/* <div className="space-y-4">
                {ABOUT.highlights.map((highlight, index) => (
                  <motion.div
                    key={highlight}
                    custom={index}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    variants={highlightVariants}
                    className="flex items-center gap-4"
                  >
                    <div className="w-2 h-2 rounded-full bg-accent-warm flex-shrink-0" />
                    <p className="text-foreground font-medium">{highlight}</p>
                  </motion.div>
                ))}
              </div> */}
            </div>
          </Reveal>

          {/* Right: Profile Image */}
          <Reveal direction="right">
            <div className="relative">
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                className="relative aspect-square rounded-2xl overflow-hidden border border-border shadow-1xl"
              >
                {/* Profile Image */}
                <Image
                  src="/images/mohit.png"
                  alt="Mohit - Graphic Designer"
                  fill
                  priority
                  className="object-cover transition-transform duration-700 hover:scale-105"
                />

                {/* Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent" />

                {/* Decorative Glow */}
                <div className="absolute top-0 right-0 w-48 h-48 bg-accent-warm/15 rounded-full blur-3xl" />
                <div className="absolute bottom-0 left-0 w-48 h-48 bg-accent-cool/10 rounded-full blur-3xl" />
              </motion.div>

              {/* Floating Experience Card */}
              <motion.div
                animate={{ y: [-8, 8, -8] }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="absolute -bottom-5 -right-5 bg-surface-dark/95 backdrop-blur-md border border-border rounded-2xl px-6 py-5 shadow-xl"
              >
                <p className="text-sm text-text-secondary">
                  Professional Experience
                </p>

                <h3 className="text-2xl font-bold text-accent-warm mt-1">
                  {ABOUT.experience}
                </h3>

                <p className="text-sm text-text-secondary mt-1">
                  {ABOUT.experienceDescription.join(' • ')}
                </p>
              </motion.div>
            </div>
          </Reveal>

        </div>
      </div>
    </section>
  )
}
