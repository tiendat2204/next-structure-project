import type { Metadata } from 'next'
import { Suspense } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { ExampleForm } from '@/features/examples/components/example-form'
import { ExampleList } from '@/features/examples/components/example-list'

export const metadata: Metadata = { title: 'Examples' }

export default function ExamplesPage () {
  return (
    <div className='grid gap-6 md:grid-cols-[1fr_320px]'>
      <Card>
        <CardHeader>
          <CardTitle>Examples</CardTitle>
        </CardHeader>
        <CardContent>
          {/* nuqs reads the search params, which needs a Suspense boundary in a static page. */}
          <Suspense>
            <ExampleList />
          </Suspense>
        </CardContent>
      </Card>
      <Card>
        <CardHeader>
          <CardTitle>New example</CardTitle>
        </CardHeader>
        <CardContent>
          <ExampleForm />
        </CardContent>
      </Card>
    </div>
  )
}
