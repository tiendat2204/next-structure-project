import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { siteConfig } from '@/config/site'

const stack = [
  'Next.js 16 (App Router, Turbopack)',
  'React 19 + TypeScript 6',
  'Tailwind CSS 4 + shadcn/ui (Radix)',
  'TanStack Query 5 + axios',
  'react-hook-form 7 + zod 4',
  'zustand 5, nuqs, motion, sonner'
]

export default function HomePage () {
  return (
    <div className='flex flex-col gap-8'>
      <section className='flex flex-col gap-3'>
        <h1 className='text-3xl font-bold'>{siteConfig.name}</h1>
        <p className='text-muted-foreground'>{siteConfig.description}</p>
        <div>
          <Button asChild>
            <Link href='/examples'>Open the example feature</Link>
          </Button>
        </div>
      </section>
      <Card>
        <CardHeader>
          <CardTitle>What is inside</CardTitle>
          <CardDescription>Start in src/features: copy the examples folder for each new feature.</CardDescription>
        </CardHeader>
        <CardContent>
          <ul className='list-disc pl-5 text-sm'>
            {stack.map(item => <li key={item}>{item}</li>)}
          </ul>
        </CardContent>
      </Card>
    </div>
  )
}
