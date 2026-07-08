'use client'

import { motion, type Variants } from 'framer-motion'
import type { Project } from '@/lib/types'
import { getAspectRatioStyle } from '@/lib/utils'
import { HoverGlow } from '../HoverGlow'
import { ProjectMedia } from './ProjectMedia'

interface ProjectCardProps {
  project: Project
}

const cardVariants: Variants = {
  rest: { scale: 1 },
  hover: {
    scale: 1.02,
    transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] },
  },
}

const overlayVariants: Variants = {
  rest: { opacity: 0 },
  hover: {
    opacity: 1,
    transition: { duration: 0.35, ease: 'easeOut' },
  },
}

const overlayContentVariants: Variants = {
  rest: { y: 20, opacity: 0 },
  hover: {
    y: 0,
    opacity: 1,
    transition: { duration: 0.4, ease: [0.22, 1, 0.36, 1], delay: 0.05 },
  },
}

export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <HoverGlow className="h-full">
      <motion.article
        className="relative w-full overflow-hidden rounded-xl border border-border bg-surface-dark shadow-lg"
        style={getAspectRatioStyle(project.ratio)}
        variants={cardVariants}
        initial="rest"
        whileHover="hover"
      >
        <ProjectMedia media={project.media} title={project.title} />

        <motion.div
          variants={overlayVariants}
          className="pointer-events-none absolute inset-0"
        >
          {/* <div className="absolute inset-0 bg-gradient-to-t from-background/95 via-background/45 to-transparent backdrop-blur-[3px]" />
          <motion.div
            variants={overlayContentVariants}
            className="relative flex h-full flex-col justify-end p-5 md:p-6"
          >
            <span className="mb-2 text-[11px] font-medium uppercase tracking-[0.2em] text-accent/80">
              {project.category}
            </span>
            <h3 className="font-serif text-xl font-semibold leading-tight text-foreground md:text-2xl">
              {project.title}
            </h3>
          </motion.div> */}
        </motion.div>
      </motion.article>
    </HoverGlow>
  )
}
