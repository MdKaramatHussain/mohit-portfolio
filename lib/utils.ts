import type { CSSProperties } from 'react'
import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function getAspectRatioStyle(ratio: string): CSSProperties {
  return { aspectRatio: ratio }
}

export function resolveMediaSrc(src: string): string {
  if (src.startsWith('./')) return src.slice(1)
  if (src.startsWith('/')) return src
  return `/${src}`
}
