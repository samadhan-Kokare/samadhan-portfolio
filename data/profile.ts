import type { Profile, HeroStat, SocialLink, AboutContent, ContactContent, Education } from '@/types/portfolio'
import { currentJob } from './experience'
import { projects } from './projects'

const { role, company, location } = currentJob
export const profile = {
  name: 'Samadhan Kokare',
  title: 'Frontend Developer',
  headline: 'Frontend Developer | React.js | Next.js | TypeScript',
  targetPositions: ['Frontend Developer', 'React.js Developer', 'Next.js Developer', 'Software Engineer – Frontend'],
  location: 'Mumbai, India',
  phone: '+91 78877 14554',
  email: 'samadhankokare1999@gmail.com',
  linkedin: 'https://www.linkedin.com/in/samadhan-kokare-2a5390220/',
  github: 'https://github.com/samadhan-kokare',
  portfolio: 'https://samadhan-portfolio-two.vercel.app/',
  resumeFile: '/SAMADHAN_KOKARE_Frontend.pdf',
  resumeDownloadName: 'Samadhan_Kokare_Frontend_Developer.pdf',
  currentJob: { role, company, location },
  yearsInIT: 4,
} satisfies Profile

const emailHref = 'mailto:' + profile.email
export const socials = [
  { label: 'GitHub', href: profile.github, icon: 'github' },
  { label: 'LinkedIn', href: profile.linkedin, icon: 'linkedin' },
  { label: 'Email', href: emailHref, icon: 'mail' },
] satisfies SocialLink[]

export const resume = {
  label: 'Download Resume',
  href: profile.resumeFile,
  download: profile.resumeDownloadName,
}

export const hero = {
  greeting: "Hello, I'm",
  heading: profile.name + '.',
  title: profile.title,
  tagline: 'Building intuitive interfaces for complex business applications.',
  description: 'I build web applications with React.js, Next.js and TypeScript, focusing on reusable components, responsive interfaces and performance.',
  mobileDescription: 'I build modern web applications with React.js, Next.js and TypeScript.',
  primary: { label: 'View Projects', href: '#projects' },
  secondary: { label: 'Get in Touch', href: '#contact' },
  resume,
  socials,
}

export const heroStats = [
  { id: 'years', value: profile.yearsInIT, suffix: '+', label: 'Years in IT' },
  { id: 'users', value: 400, label: 'HRMS Users' },
  { id: 'professional', value: projects.filter(p => p.projectType === 'professional').length, label: 'Professional Projects' },
  { id: 'enterprise', value: 2, label: 'Enterprise Applications Built From Scratch', context: 'Built as part of a team' },
] satisfies HeroStat[]

export const about = {
  label: 'About Me',
  heading: 'A little more about me.',
  paragraphs: [
    "I'm Samadhan, a frontend developer based in Mumbai with over four years of professional IT experience. I specialize in building web applications using React.js, Next.js and TypeScript.",
    "At Cloudrevel Innovation, I've contributed to building two enterprise applications from scratch, including My People, an HR management platform serving 400 users, and MyRecruit, a recruitment management platform currently under development.",
    "My work involves building reusable UI components, developing complex form workflows, integrating REST APIs, managing application state and optimizing frontend performance.",
    "I enjoy understanding how applications work behind the scenes, solving practical engineering problems and creating interfaces that simplify everyday tasks.",
    "Outside my professional work, I'm designing and developing CAFlow, a management platform for chartered accountancy firms, while expanding my knowledge of backend development, database modeling and system design."
  ],
  cards: [
    { title: 'Currently Working', value: role, description: company },
    { title: 'Based In', value: profile.location },
    { title: 'Currently Building', value: 'CAFlow', description: 'CA Firm Management System' },
    { title: 'Engineering Interests', items: ['Frontend Architecture', 'Performance Optimization', 'Reusable Components', 'UI Engineering', 'System Design', 'Full-Stack Development'] },
  ],
} satisfies AboutContent

export const education = {
  degree: 'Bachelor of Technology (B.Tech)',
  institution: "KIT's Autonomous College of Engineering",
  location: 'Kolhapur, Maharashtra, India',
  graduation: 'June 2021',
} satisfies Education

export const contact = {
  heading: "Let's build something together.",
  description: "I'm interested in frontend engineering opportunities where I can contribute to meaningful products, solve challenging problems and continue growing as a software engineer.",
  primary: { label: 'Send an Email', href: emailHref },
  secondary: resume,
  phone: { label: profile.phone, href: 'tel:' + profile.phone.replaceAll(' ', '') },
  location: profile.location,
  copyEmail: profile.email,
  socials,
} satisfies ContactContent
