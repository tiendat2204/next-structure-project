import { z } from 'zod'

export const exampleStatuses = ['todo', 'in-progress', 'done'] as const

export const exampleSchema = z.object({
  id: z.string(),
  title: z.string(),
  status: z.enum(exampleStatuses),
  createdAt: z.string()
})

export type Example = z.infer<typeof exampleSchema>

/** Shared by the form (client) and the route handler (server), so both validate the same rules. */
export const createExampleSchema = z.object({
  title: z.string().trim().min(3, 'At least 3 characters').max(80, 'At most 80 characters'),
  status: z.enum(exampleStatuses)
})

export type CreateExampleInput = z.infer<typeof createExampleSchema>

export interface ExampleListParams {
  q?: string
  page?: number
  pageSize?: number
}
