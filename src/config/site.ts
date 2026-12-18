export const siteConfig = {
  name: process.env.NEXT_PUBLIC_SITE_NAME?.trim() || 'Next Starter',
  description: 'Next.js 16 starter with React 19, Tailwind CSS 4, shadcn/ui and TanStack Query.',
  url: process.env.NEXT_PUBLIC_SITE_URL?.trim() || 'http://localhost:3000'
} as const

export const navItems = [
  { href: '/', label: 'Home' },
  { href: '/examples', label: 'Examples' }
] as const
