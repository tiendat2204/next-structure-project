/** Cookie names for the session tokens; override them per environment in .env.local. */
export const ACCESS_TOKEN_COOKIE = process.env.NEXT_PUBLIC_ACCESS_TOKEN_COOKIE?.trim() || 'access_token'

export const REFRESH_TOKEN_COOKIE = process.env.NEXT_PUBLIC_REFRESH_TOKEN_COOKIE?.trim() || 'refresh_token'

export const DEFAULT_PAGE_SIZE = 10

/** API routes, relative to the client's base URL. Keep every path here so a rename is one edit. */
export const API_ROUTES = {
  auth: {
    refresh: '/auth/refresh'
  },
  examples: '/examples'
} as const
