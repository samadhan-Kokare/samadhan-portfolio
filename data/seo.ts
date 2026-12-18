import type { Metadata } from 'next'
import type { Project } from '@/types/portfolio'
import { profile } from './profile'

export const siteUrl = new URL(process.env.NEXT_PUBLIC_SITE_URL || profile.portfolio)
const title = profile.name + ' | Frontend Developer – React.js, Next.js & TypeScript'
const description = 'Frontend developer based in Mumbai specializing in React.js, Next.js and TypeScript. Explore my enterprise applications, frontend projects and professional experience.'

export const siteMetadata: Metadata = {
  metadataBase: siteUrl,
  title: { default: title, template: '%s | ' + profile.name },
  description,
  keywords: [profile.name, ...profile.targetPositions, 'TypeScript Developer', 'Mumbai Frontend Developer', 'Next.js Portfolio'],
  alternates: { canonical: siteUrl },
  openGraph: { title, description, url: siteUrl, type: 'website' },
  twitter: { card: 'summary', title, description },
}

export const person = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: profile.name,
  jobTitle: profile.currentJob.role,
  worksFor: { '@type': 'Organization', name: profile.currentJob.company },
  url: siteUrl.href,
  sameAs: [profile.github, profile.linkedin],
}

export function projectMetadata(project: Project): Metadata {
  const title = project.title + ' – ' + project.subtitle
  const description = project.shortDescription
  const url = new URL('/projects/' + project.slug, siteUrl)
  const images = project.coverImage ? [{ url: project.coverImage.src, alt: project.coverImage.alt }] : undefined
  return {
    title, description,
    alternates: { canonical: url },
    openGraph: { title, description, url, images },
    twitter: { card: 'summary', title, description, images },
  }
}
