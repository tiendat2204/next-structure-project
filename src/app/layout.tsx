import type { Metadata } from 'next'
import { JetBrains_Mono as JetBrainsMono } from 'next/font/google'
import { SiteHeader } from '@/components/layouts/site-header'
import { siteConfig } from '@/config/site'
import { cn } from '@/lib/utils'
import { Providers } from './providers'
import './globals.css'

const jetbrainsMono = JetBrainsMono({ subsets: ['latin'], variable: '--font-mono' })

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: { default: siteConfig.name, template: `%s | ${siteConfig.name}` },
  description: siteConfig.description
}

export default function RootLayout ({ children }: { children: React.ReactNode }) {
  return (
    <html lang='en' className={cn('font-mono', jetbrainsMono.variable)} suppressHydrationWarning>
      <body className='min-h-dvh bg-background text-foreground antialiased'>
        <Providers>
          <SiteHeader />
          <main className='mx-auto max-w-5xl px-4 py-10'>{children}</main>
        </Providers>
      </body>
    </html>
  )
}
