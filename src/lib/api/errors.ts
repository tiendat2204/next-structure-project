import { isAxiosError } from 'axios'
import type { ProblemDetails } from '@/types'

export type ApiErrorKind = 'unauthorized' | 'forbidden' | 'not-found' | 'validation' | 'http' | 'network'

export class ApiError extends Error {
  readonly kind: ApiErrorKind
  readonly status?: number
  readonly problem?: ProblemDetails

  constructor (kind: ApiErrorKind, message: string, options: { status?: number, problem?: ProblemDetails } = {}) {
    super(message)
    this.name = 'ApiError'
    this.kind = kind
    this.status = options.status
    this.problem = options.problem
  }

  /** Field errors from a 400/422 response, keyed by field name. */
  get fieldErrors (): Record<string, string[]> {
    return this.problem?.errors ?? {}
  }
}

function kindFromStatus (status: number): ApiErrorKind {
  if (status === 401) return 'unauthorized'
  if (status === 403) return 'forbidden'
  if (status === 404) return 'not-found'
  if (status === 400 || status === 422) return 'validation'
  return 'http'
}

/** Turns anything axios throws into an ApiError, so callers handle one error type. */
export function toApiError (error: unknown): ApiError {
  if (error instanceof ApiError) return error

  if (isAxiosError(error)) {
    if (!error.response) return new ApiError('network', 'Network error. Check your connection and try again.')

    const { status, data } = error.response
    const problem = typeof data === 'object' && data !== null ? data as ProblemDetails : undefined
    const message = problem?.detail || problem?.title || error.message

    return new ApiError(kindFromStatus(status), message, { status, problem })
  }

  return new ApiError('http', error instanceof Error ? error.message : 'Unexpected error')
}

export function isUnauthorized (error: unknown): error is ApiError {
  return error instanceof ApiError && error.kind === 'unauthorized'
}
