export interface ProjectMediaImage {
  type: 'image'
  src: string
}

export interface ProjectMediaVideo {
  type: 'video'
  src: string
}

export type ProjectMedia = ProjectMediaImage | ProjectMediaVideo

export interface Project {
  id: string
  title: string
  category: 'Video Editor' | 'Graphic Designer'
  ratio: string
  media: ProjectMedia
}

export interface Skill {
  id: string
  name: string
  logo: string
}

// Service
export interface Service {
  title: string
  description: string
  icon: string
}

// Process step
export interface ProcessStep {
  number: string
  title: string
  description: string
}

// Navigation link
export interface NavLink {
  label: string
  href: string
}

// Animation variants
export interface AnimationVariants {
  hidden: {
    [key: string]: string | number
  }
  visible: {
    [key: string]: string | number | { duration: number }
    transition: {
      duration: number
    }
  }
}
