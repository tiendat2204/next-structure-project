'use client'

import dynamic from 'next/dynamic'
import { NuqsAdapter } from 'nuqs/adapters/next/app'
import { QueryClientProvider } from '@tanstack/react-query'
import { MotionConfig } from 'motion/react'
import { ThemeProvider } from 'next-themes'
import { Toaster } from '@/components/ui/sonner'
import { getQueryClient } from '@/lib/query-client'

const ReactQueryDevtools = dynamic(
  () => import('@tanstack/react-query-devtools').then(mod => mod.ReactQueryDevtools),
  { ssr: false }
)

export function Providers ({ children }: { children: React.ReactNode }) {
  const queryClient = getQueryClient()
  const enableDevtools = process.env.NEXT_PUBLIC_ENABLE_REACT_QUERY_DEVTOOLS === 'true'

  return (
    <ThemeProvider attribute='class' defaultTheme='system' disableTransitionOnChange enableSystem>
      <NuqsAdapter>
        <QueryClientProvider client={queryClient}>
          {/* reducedMotion='user' turns transform and layout animations off for people who ask for less motion. */}
          <MotionConfig reducedMotion='user'>{children}</MotionConfig>
          <Toaster richColors />
          {enableDevtools ? <ReactQueryDevtools initialIsOpen={false} /> : null}
        </QueryClientProvider>
      </NuqsAdapter>
    </ThemeProvider>
  )
}
