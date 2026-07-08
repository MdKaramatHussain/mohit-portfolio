'use client'

import { useState } from 'react'
import { motion, AnimatePresence, Variants } from 'framer-motion'
import { PORTFOLIO_PROJECTS, PORTFOLIO_CATEGORIES } from '@/lib/constants'
import { ProjectCard } from '../Projects/ProjectCard'
import { Reveal } from '../Reveal'

export function PortfolioSection() {
  const [activeCategory, setActiveCategory] = useState('Video Editor')
  const filteredProjects =
    activeCategory === 'All'
      ? PORTFOLIO_PROJECTS
      : PORTFOLIO_PROJECTS.filter((project) => project.category === activeCategory)
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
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
    exit: {
      opacity: 0,
      y: -20,
      transition: { duration: 0.3 },
    },
  } as Variants

  return (
    <section id="work" className="relative py-20 md:py-32 bg-surface-light">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <Reveal direction="up">
            <h2 className="text-4xl md:text-5xl font-serif font-bold mb-4 text-foreground">
              See My Works
            </h2>
            <p className="text-text-secondary text-lg max-w-2xl mx-auto">
              A curated selection of projects we&apos;re proud to showcase.
            </p>
          </Reveal>
        </div>

        {/* Category Filter */}
        <Reveal direction="up" delay={0.1}>
          <div className="flex flex-wrap justify-center gap-3 mb-12">
            {PORTFOLIO_CATEGORIES.map((category) => (
              <motion.button
                key={category}
                onClick={() => setActiveCategory(category)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className={`px-6 py-2 rounded-full font-medium text-sm transition-all ${activeCategory === category
                  ? 'bg-accent text-background'
                  : 'border border-border text-text-secondary hover:text-foreground'
                  }`}
              >
                {category}
              </motion.button>
            ))}
          </div>
        </Reveal>

        {/* Portfolio Grid */}
        <motion.div
          key={activeCategory}
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.div
                key={project.id}
                variants={itemVariants}
                exit="exit"
                layoutId={`project-${project.id}`}
              >
                <ProjectCard project={project} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* View All CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-8 py-3 border border-accent text-accent font-semibold rounded-full hover:bg-accent hover:text-background transition-all"
          >
            View All Projects
          </motion.button>
        </motion.div>
      </div>
    </section>
  )
}
