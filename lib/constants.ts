// Site metadata and navigation
import type { Project, Skill } from './types'

export const SITE_NAME = 'Portfolio'
export const SITE_DESCRIPTION = 'Creative design and development portfolio of Mohit'
export const SITE_URL = 'https://mohitportfolio.com'

export const NAV_LINKS = [
  { label: 'Portfolio', href: '#portfolio' },
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Contact', href: '#contact' },
]

// Hero section
export const HERO = {
  subtitle: 'Welcome to',
  title: 'Creative Excellence',
  description: 'We craft digital experiences that inspire and engage. Our team specializes in elegant design and robust development.',
  cta: 'View Our Work',
}

// About section
export const ABOUT = {
  title: 'Hi, I\'m Mohit Kumar Gupta',
  subtitle: 'Who Am I',
  experience: '3+ Years',
  experienceDescription: ['Video Editor', 'Graphic Designer', 'Content Creator'],
  description: ['A professional Video Editor and Graphic Designer with 3 years of experience in video editing and 2 years in graphic design.',
    'I specialize in editing podcasts, YouTube videos, short-form reels, advertisements, promotional videos, and other digital content. Along with editing and design, I have a strong understanding of social media marketing, helping create content that boosts engagement, strengthens brand visibility, and delivers better results.',
    'By combining creativity, storytelling, and strategy, I transform ideas into high-quality visuals that help brands, businesses, and creators stand out in today\'s digital world.'
  ],
  highlights: [
    'Award-winning design & development',
    'Client-focused collaborative process',
    'Cutting-edge technology stack',
    'Digital-first philosophy',
  ],
}

// Statistics
export const STATS = [
  { label: 'Projects Completed', value: '150+' },
  { label: 'Years Experience', value: '3+' },
  { label: 'Clients Served', value: '10+' },
  { label: 'Client Satisfaction', value: '98%' },
]

// Portfolio projects
export const PORTFOLIO_PROJECTS: Project[] = [
  {
    id: '1',
    title: 'Girl',
    category: 'Graphic Designer',
    ratio: '3/4',
    media: {
      type: 'image',
      src: './graphics-work/girl.png',
    },
  },
  {
    id: '2',
    title: 'nivia',
    category: 'Graphic Designer',
    ratio: '1/1',
    media: {
      type: 'image',
      src: './graphics-work/nivia.png',
    },
  },
  {
    id: '3',
    title: 'pure-water',
    category: 'Graphic Designer',
    ratio: '2/1',
    media: {
      type: 'image',
      src: './graphics-work/pure-water.gif',
    },
  },
  {
    id: '4',
    title: 'sony',
    category: 'Graphic Designer',
    ratio: '1/1',
    media: {
      type: 'image',
      src: './graphics-work/sony.png',
    },
  },
  {
    id: '5',
    title: 'untold-story',
    category: 'Graphic Designer',
    ratio: '1/1',
    media: {
      type: 'image',
      src: './graphics-work/untold-story.png',
    },
  },
  {
    id: '6',
    title: 'yoga-day',
    category: 'Graphic Designer',
    ratio: '1/1',
    media: {
      type: 'image',
      src: './graphics-work/yoga-day.png',
    },
  },
  {
    id: '7',
    title: 'yoga',
    category: 'Graphic Designer',
    ratio: '1/1',
    media: {
      type: 'image',
      src: './graphics-work/yoga.png',
    },
  },
  {
    id: '8',
    title: 'ai-ads',
    category: 'Video Editor',
    ratio: '9/16',
    media: {
      type: 'video',
      src: './video-editing/ai-ads.mov',
    },
  },
  {
    id: '9',
    title: 'prodcast',
    category: 'Video Editor',
    ratio: '9/16',
    media: {
      type: 'video',
      src: './video-editing/prodcast.mov',
    },
  },
  {
    id: '10',
    title: 'prodcast1',
    category: 'Video Editor',
    ratio: '9/16',
    media: {
      type: 'video',
      src: './video-editing/prodcast1.mov',
    },
  },
  {
    id: '11',
    title: 'real-estate-video',
    category: 'Video Editor',
    ratio: '9/16',
    media: {
      type: 'video',
      src: './video-editing/real-estate-video.mp4',
    },
  },
  {
    id: '12',
    title: 'social-media',
    category: 'Video Editor',
    ratio: '9/16',
    media: {
      type: 'video',
      src: './video-editing/social-media.mov',
    },
  },
  {
    id: '13',
    title: 'social-media1',
    category: 'Video Editor',
    ratio: '9/16',
    media: {
      type: 'video',
      src: './video-editing/social-media1.mov',
    },
  },
  {
    id: '14',
    title: 'social-media2',
    category: 'Video Editor',
    ratio: '9/16',
    media: {
      type: 'video',
      src: './video-editing/social-media2.mp4',
    },
  },
  {
    id: '15',
    title: 'social-media3',
    category: 'Video Editor',
    ratio: '9/16',
    media: {
      type: 'video',
      src: './video-editing/social-media3.mov',
    },
  },
]

export const PORTFOLIO_CATEGORIES = ['Video Editor', 'Graphic Designer',]

// Skills
export const SKILLS: Skill[] = [
  { id: 'davinci-resolve', name: 'DaVinci Resolve', logo: '/skills/DaVinci Resolve.png' },
  { id: 'premiere', name: 'Adobe Premiere Pro', logo: '/skills/Premier Pro.jpg' },
  { id: 'after-effects', name: 'Adobe After Effects', logo: '/skills/After Effects.png' },
  { id: 'photoshop', name: 'Photoshop', logo: '/skills/Photoshop.png' },
  { id: 'illustrator', name: 'Illustrator', logo: '/skills/Illustrator.png' },
  { id: 'colour-grading', name: 'Colour Grading', logo: '/skills/Colour Grading.png' },
]

// Services
export const SERVICES = [
  {
    title: 'Video Editing',
    description: 'Professional editing for YouTube videos, podcasts, interviews, corporate videos, and social media content.',
    icon: 'Video',
  },
  {
    title: 'Graphic Design',
    description: 'Creative thumbnails, social media posts, banners, branding assets, and marketing visuals.',
    icon: 'Palette',
  },
  {
    title: 'Motion Graphics',
    description: 'Eye-catching animations, logo reveals, text animations, and promotional motion graphics.',
    icon: 'Motion',
  },
  {
    title: 'Color Grading',
    description: 'Professional color correction and cinematic grading to give every video a premium look.',
    icon: 'Palette',
  },
  {
    title: 'Social Media Content',
    description: 'High-performing Instagram Reels, YouTube Shorts, LinkedIn videos, and ad creatives optimized for engagement',
    icon: 'Smartphone',
  },
  {
    title: 'AI Video & Creative Ads',
    description: 'AI-powered product advertisements, CGI-style videos, and creative visual campaigns using the latest AI tools.',
    icon: 'AI',
  },
]

// Process/Timeline
export const PROCESS_STEPS = [
  {
    number: '01',
    title: 'Discovery',
    description: 'We begin by understanding your goals, audience, and market landscape through in-depth research and consultation.',
  },
  {
    number: '02',
    title: 'Strategy',
    description: 'Our team develops a comprehensive strategy that aligns with your vision and objectives for maximum impact.',
  },
  {
    number: '03',
    title: 'Design',
    description: 'We create beautiful, user-centered designs that balance aesthetics with functionality and usability.',
  },
  {
    number: '04',
    title: 'Development',
    description: 'Our developers bring designs to life with clean, efficient code and cutting-edge technologies.',
  },
  {
    number: '05',
    title: 'Launch',
    description: 'We ensure a smooth launch with testing, optimization, and comprehensive deployment support.',
  },
]

// Contact/CTA
export const CONTACT = {
  title: 'Let\'s Connect',
  description: 'I\'m always looking for new opportunities to collaborate and create something extraordinary. Let\'s connect and see how I can help you achieve your goals.',
  email: 'mohitgraphic15@gmail.com',
  phone: '+91 8271213351',
  cta: 'Contact Me',
}

// Footer
export const FOOTER = {
  copyright: 'Md Karamat Hussain',
  socialLinks: [
    { name: 'Instagram', href: 'https://instagram.com/mohit_inspiro' },
    { name: 'LinkedIn', href: 'https://linkedin.com' },
    { name: 'X', href: 'https://twitter.com' },
  ],
  footerLinks: [
    { label: 'Privacy', href: '#' },
    { label: 'Terms', href: '#' },
    { label: 'Sitemap', href: '#' },
  ],
}
