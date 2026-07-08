'use client'

import Image from 'next/image'
import { motion } from 'framer-motion'
import type { Skill } from '@/lib/types'
import { HoverGlow } from '../HoverGlow'

interface SkillCardProps {
  skill: Skill
  index: number
}

export function SkillCard({ skill, index }: SkillCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ delay: index * 0.06, duration: 0.5, ease: 'easeOut' }}
      whileHover={{ y: -6, scale: 1.03 }}
    >
      <HoverGlow className="h-full" intensity="low">
        <div className="flex h-full flex-col items-center justify-center gap-4 rounded-xl border border-border bg-surface-dark/60 p-6 backdrop-blur-md transition-colors duration-300 hover:bg-surface-dark/80">
          <div className="relative flex h-16 w-16 items-center justify-center">
            <Image
              src={skill.logo}
              alt={`${skill.name} logo`}
              width={64}
              height={64}
              className="h-14 w-14 object-contain"
            />
          </div>
          <p className="text-center text-sm font-medium text-foreground">{skill.name}</p>
        </div>
      </HoverGlow>
    </motion.div>
  )
}
