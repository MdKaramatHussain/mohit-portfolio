'use client'

import { SKILLS } from '@/lib/constants'
import { Reveal } from '../Reveal'
import { SkillCard } from './SkillCard'

export function SkillsSection() {
  return (
    <section id="skills" className="relative bg-background py-10 md:py-2 md:mt-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-6 text-center">
          <Reveal direction="up">
            <p className="mb-4 text-sm font-medium uppercase tracking-widest text-accent-warm">
              Tools & Technologies I Use
            </p>
            <h2 className="font-serif text-4xl font-bold text-foreground md:text-5xl">
              Skills
            </h2>
          </Reveal>
        </div>

        <div className="grid grid-cols-2 gap-4 sm:gap-6 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6">
          {SKILLS.map((skill, index) => (
            <SkillCard key={skill.id} skill={skill} index={index} />
          ))}
        </div>
      </div>
    </section>
  )
}
