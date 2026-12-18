import type { Preview } from '@storybook/nextjs-vite'
import { NuqsAdapter } from 'nuqs/adapters/next/app'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import '../src/app/globals.css'

const preview: Preview = {
  parameters: {
    nextjs: { appDirectory: true },
    layout: 'padded'
  },
  // Same providers as src/app/providers.tsx, with a fresh client per story so cached data never leaks between stories.
  decorators: [
    Story => (
      <NuqsAdapter>
        <QueryClientProvider client={new QueryClient({ defaultOptions: { queries: { retry: false } } })}>
          <Story />
        </QueryClientProvider>
      </NuqsAdapter>
    )
  ]
}

export default preview
