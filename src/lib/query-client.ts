import { isServer, QueryClient } from '@tanstack/react-query'
import { ApiError } from '@/lib/api/errors'

const MAX_QUERY_RETRIES = 1
/** Client errors that can succeed on a second try (timeout, rate limit). */
const RETRYABLE_CLIENT_STATUSES = new Set([408, 429])

/** Retries a failed read once, except for a definite client error (400, 403, 404...). */
export function shouldRetryQuery (failureCount: number, error: unknown): boolean {
  if (failureCount >= MAX_QUERY_RETRIES) return false

  const status = error instanceof ApiError ? error.status : undefined

  return !(status !== undefined && status >= 400 && status < 500 && !RETRYABLE_CLIENT_STATUSES.has(status))
}

function makeQueryClient () {
  return new QueryClient({
    defaultOptions: {
      queries: {
        staleTime: 60 * 1000,
        // A server render must not wait for a retry; the browser refetches whatever the server could not.
        retry: isServer ? 0 : shouldRetryQuery,
        refetchOnWindowFocus: false
      }
    }
  })
}

let browserQueryClient: QueryClient | undefined

/** New client per server request, one shared client in the browser. */
export function getQueryClient () {
  if (isServer) return makeQueryClient()

  browserQueryClient ??= makeQueryClient()
  return browserQueryClient
}
