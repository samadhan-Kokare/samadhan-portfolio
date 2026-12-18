import type { NavigationItem } from '@/types/portfolio'
import { resume } from './profile'

export const navigation = ['Home', 'About', 'Experience', 'Projects', 'Skills', 'Contact']
  .map(label => ({ label, href: '#' + label.toLowerCase() })) satisfies NavigationItem[]

export const actions = {
  themeToggle: 'Theme Toggle',
  resume,
  backToTop: { label: 'Back to Top', href: '#home' },
}
