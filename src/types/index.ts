/** Page of results as the API returns it. */
export interface Paginated<T> {
  items: T[]
  total: number
  page: number
  pageSize: number
}

/** RFC 9457 problem details, the error body most REST APIs send. */
export interface ProblemDetails {
  type?: string
  title?: string
  status?: number
  detail?: string
  errors?: Record<string, string[]>
}
