import { Navigation } from '@/components/Navigation'
import { Footer } from '@/components/Footer'
import { AnimatedCursor } from '@/components/AnimatedCursor'
import { HeroSection } from '@/components/sections/Hero'
import { AboutSection } from '@/components/sections/About'
import { SkillsSection } from '@/components/Skills/SkillsSection'
import { StatisticsSection } from '@/components/sections/Statistics'
import { PortfolioSection } from '@/components/sections/Portfolio'
import { ServicesSection } from '@/components/sections/Services'
import { ProcessSection } from '@/components/sections/Process'
import { ContactSection } from '@/components/sections/Contact'

export default function Page() {
  return (
    <main className="relative min-h-screen overflow-x-hidden">
      <AnimatedCursor />
      <Navigation />
      
      {/* Main content with proper spacing for fixed header */}
      <div className="pt-6">
        {/* <HeroSection /> */}
        <AboutSection />
        <SkillsSection />
        <StatisticsSection />
        <PortfolioSection />
        <ServicesSection />
        <ProcessSection />
        <ContactSection />
      </div>

      <Footer />
    </main>
  )
}
