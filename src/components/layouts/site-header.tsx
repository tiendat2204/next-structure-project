import Link from 'next/link'
import { ThemeSwitcher } from '@/components/theme/theme-switcher'
import { navItems, siteConfig } from '@/config/site'

export function SiteHeader () {
  return (
    <header className='border-b'>
      <div className='mx-auto flex h-14 max-w-5xl items-center gap-6 px-4'>
        <Link href='/' className='font-semibold'>{siteConfig.name}</Link>
        <nav className='flex gap-4 text-sm text-muted-foreground'>
          {navItems.map(item => (
            <Link key={item.href} href={item.href} className='hover:text-foreground'>{item.label}</Link>
          ))}
        </nav>
        <div className='ml-auto'>
          <ThemeSwitcher />
        </div>
      </div>
    </header>
  )
}
