export interface ExperienceBullet { text: string; metric?: string }
export interface Experience {
  id: string
  role: string
  company: string
  location: string
  startDate: string
  endDate: string
  period: string
  current: boolean
  description: string
  bullets: ExperienceBullet[]
  technologies: string[]
  relatedProjectIds: string[]
}

export type ProjectStatus = 'production' | 'in-development' | 'completed'
export type ProjectType = 'professional' | 'personal'
export type ProjectBullet = ExperienceBullet
export interface ProjectImage { src: string; alt: string }
export interface Project {
  id: string
  slug: string
  title: string
  subtitle: string
  category?: string
  company?: string
  projectType: ProjectType
  status?: ProjectStatus
  featured: boolean
  context?: string
  shortDescription: string
  description: string
  role: string
  stack: string[]
  bullets: ProjectBullet[]
  responsibilities?: string[]
  technicalHighlights?: string[]
  challenges?: string[]
  solutions?: string[]
  outcomes?: string[]
  liveUrl?: string
  githubUrl?: string
  coverImage?: ProjectImage
  gallery?: ProjectImage[]
  imageAlt?: string
  relatedExperienceId?: string
  teamSize?: number
  users?: number
  capabilities?: string[]
  workflow?: string[]
  sections?: string[]
  completedDesign?: string[]
  plannedFeatures?: string[]
  plannedStack?: string[]
  technicalInterests?: string[]
}

export interface SkillGroup {
  id: string
  label: string
  skills: string[]
  description?: string
  icon?: string
  category?: 'core' | 'learning'
}

export interface Education {
  degree: string
  institution: string
  location: string
  graduation: string
}

export interface NavigationItem { label: string; href: string; download?: string }
export interface SocialLink extends NavigationItem { icon: string }
export interface Profile {
  name: string
  title: string
  headline: string
  targetPositions: string[]
  location: string
  phone: string
  email: string
  linkedin: string
  github: string
  portfolio: string
  resumeFile: string
  resumeDownloadName: string
  currentJob: Pick<Experience, 'role' | 'company' | 'location'>
  yearsInIT: number
}

export interface HeroStat {
  id: string
  value: number
  suffix?: string
  label: string
  mobileLabel?: string
  context?: string
}

export type AboutCard = { title: string } & (
  | { value: string; description?: string }
  | { items: string[] }
)
export interface AboutContent {
  label: string
  heading: string
  paragraphs: string[]
  cards: AboutCard[]
}

export interface ContactContent {
  heading: string
  description: string
  primary: NavigationItem
  secondary: NavigationItem
  phone: NavigationItem
  location: string
  copyEmail: string
  socials: SocialLink[]
}
