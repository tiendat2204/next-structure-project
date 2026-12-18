import { type NextRequest } from 'next/server'
import { createExampleSchema } from '@/features/examples/schemas'
import { createExample, listExamples } from '@/features/examples/server/mock-store'

/** Mock REST endpoint for the examples feature. Delete it once the feature talks to your real API. */
export function GET (request: NextRequest) {
  const params = request.nextUrl.searchParams

  return Response.json(listExamples({
    q: params.get('q') ?? undefined,
    page: Number(params.get('page')) || 1,
    pageSize: Number(params.get('pageSize')) || 10
  }))
}

export async function POST (request: NextRequest) {
  const parsed = createExampleSchema.safeParse(await request.json().catch(() => null))

  if (!parsed.success) {
    return Response.json(
      { title: 'Validation failed', status: 422, errors: parsed.error.flatten().fieldErrors },
      { status: 422 }
    )
  }

  return Response.json(createExample(parsed.data), { status: 201 })
}
