'use client'

import Link from 'next/link'
import { FOOTER, SITE_NAME } from '@/lib/constants'
import { Reveal } from './Reveal'

export function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-surface-dark border-t border-border py-12 md:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Brand */}
          <Reveal direction="up">
            <div>
              <p className="text-lg font-serif font-semibold mb-2">{SITE_NAME}</p>
              <p className="text-text-secondary text-sm">
                Crafting digital experiences that inspire and engage.
              </p>
            </div>
          </Reveal>

          {/* Links */}
          <Reveal direction="up" delay={0.1}>
            <div>
              <h4 className="font-semibold mb-4 text-foreground">Navigation</h4>
              <ul className="space-y-2">
                <li>
                  <Link href="#work" className="text-text-secondary hover:text-foreground transition-colors text-sm">
                    Work
                  </Link>
                </li>
                <li>
                  <Link href="#studio" className="text-text-secondary hover:text-foreground transition-colors text-sm">
                    Studio
                  </Link>
                </li>
                <li>
                  <Link href="#services" className="text-text-secondary hover:text-foreground transition-colors text-sm">
                    Services
                  </Link>
                </li>
              </ul>
            </div>
          </Reveal>

          {/* Legal */}
          <Reveal direction="up" delay={0.2}>
            <div>
              <h4 className="font-semibold mb-4 text-foreground">Legal</h4>
              <ul className="space-y-2">
                {FOOTER.footerLinks.map((link) => (
                  <li key={link.label}>
                    <Link href={link.href} className="text-text-secondary hover:text-foreground transition-colors text-sm">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          {/* Social */}
          <Reveal direction="up" delay={0.3}>
            <div>
              <h4 className="font-semibold mb-4 text-foreground">Social</h4>
              <ul className="space-y-2">
                {FOOTER.socialLinks.map((link) => (
                  <li key={link.name}>
                    <Link href={link.href} className="text-text-secondary hover:text-foreground transition-colors text-sm">
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>

        {/* Divider */}
        <div className="border-t border-border my-8" />

        {/* Copyright */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-text-secondary text-sm">
            © {currentYear} {FOOTER.copyright}. All rights reserved.
          </p>
          <p className="text-text-secondary text-sm">
            Designed and built with care.
          </p>
        </div>
      </div>
    </footer>
  )
}
