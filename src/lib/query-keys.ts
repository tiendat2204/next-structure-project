type QueryParams = Record<string, unknown>

/** Drops undefined values and sorts keys so `{ a, b }` and `{ b, a }` share one cache entry. */
function normalizeParams (params?: QueryParams): QueryParams | undefined {
  if (!params) return undefined

  return Object.fromEntries(
    Object.entries(params)
      .filter(([, value]) => value !== undefined && value !== '')
      .sort(([left], [right]) => left.localeCompare(right))
  )
}

/** Standard key factory per resource: invalidate `all` after a write, `lists()` after a create. */
export function resourceKeys (resource: string) {
  const root = [resource] as const

  return {
    all: root,
    lists: () => [...root, 'list'] as const,
    list: (params?: QueryParams) => [...root, 'list', normalizeParams(params)] as const,
    details: () => [...root, 'detail'] as const,
    detail: (id: string) => [...root, 'detail', id] as const
  }
}
