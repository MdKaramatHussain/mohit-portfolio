'use client'

import { useEffect, useRef } from 'react'
import Image from 'next/image'
import { motion, type Variants } from 'framer-motion'
import type { ProjectMedia as ProjectMediaType } from '@/lib/types'
import { resolveMediaSrc } from '@/lib/utils'

interface ProjectMediaProps {
  media: ProjectMediaType
  title: string
}

const mediaZoomVariants: Variants = {
  rest: { scale: 1 },
  hover: {
    scale: 1.08,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
  },
}

const mediaClassName = 'h-full w-full object-cover'

export function ProjectMedia({ media, title }: ProjectMediaProps) {
  const videoRef = useRef<HTMLVideoElement>(null)
  const src = resolveMediaSrc(media.src)

  useEffect(() => {
    const video = videoRef.current
    if (!video) return

    video.play().catch(() => {})
  }, [src])

  return (
    <motion.div
      className="absolute inset-0 overflow-hidden"
      variants={mediaZoomVariants}
    >
      {media.type === 'image' ? (
        <Image
          src={src}
          alt={title}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className={mediaClassName}
        />
      ) : (
        <video
          ref={videoRef}
          src={src}
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          aria-label={title}
          className={mediaClassName}
        />
      )}
    </motion.div>
  )
}
