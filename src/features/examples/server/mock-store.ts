import 'server-only'
import type { Paginated } from '@/types'
import type { CreateExampleInput, Example, ExampleListParams } from '../schemas'

/** In-memory data for the demo. Resets on every server restart; replace with your real API. */
const items: Example[] = [
  'Set up the project',
  'Add a feature folder',
  'Wire the API client',
  'Write an E2E test',
  'Ship the first release'
].map((title, index) => ({
  id: String(index + 1),
  title,
  status: index === 0 ? 'done' : index === 1 ? 'in-progress' : 'todo',
  createdAt: new Date(Date.UTC(2026, 0, index + 1)).toISOString()
}))

export function listExamples ({ q = '', page = 1, pageSize = 10 }: ExampleListParams): Paginated<Example> {
  const needle = q.trim().toLowerCase()
  const filtered = needle ? items.filter(item => item.title.toLowerCase().includes(needle)) : items
  const start = (page - 1) * pageSize

  return { items: filtered.slice(start, start + pageSize), total: filtered.length, page, pageSize }
}

export function createExample (input: CreateExampleInput): Example {
  const item: Example = { id: crypto.randomUUID(), createdAt: new Date().toISOString(), ...input }

  items.unshift(item)
  return item
}
