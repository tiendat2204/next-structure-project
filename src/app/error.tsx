'use client'

import { Button } from '@/components/ui/button'

export default function RouteError ({ error, reset }: { error: Error & { digest?: string }, reset: () => void }) {
  return (
    <div className='flex flex-col items-start gap-4'>
      <h1 className='text-2xl font-bold'>Something went wrong</h1>
      <p className='text-muted-foreground'>{error.message}</p>
      <Button onClick={reset}>Try again</Button>
    </div>
  )
}
