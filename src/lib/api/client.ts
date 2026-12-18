import axios, { type AxiosInstance, type InternalAxiosRequestConfig } from 'axios'
import { API_ROUTES } from '@/constants'
import { toApiError } from './errors'
import { tokenStorage } from './tokens'

interface RetriableConfig extends InternalAxiosRequestConfig {
  _retried?: boolean
}

interface RefreshResponse {
  accessToken: string
  refreshToken?: string
}

/** One refresh at a time: requests that fail with 401 while a refresh runs wait for the same promise. */
let refreshPromise: Promise<string | null> | null = null

async function refreshAccessToken (baseURL: string): Promise<string | null> {
  const refreshToken = tokenStorage.getRefreshToken()

  if (!refreshToken) return null

  refreshPromise ??= axios
    .post<RefreshResponse>(`${baseURL}${API_ROUTES.auth.refresh}`, { refreshToken })
    .then(({ data }) => {
      tokenStorage.set(data)
      return data.accessToken
    })
    .catch(() => {
      tokenStorage.clear()
      return null
    })
    .finally(() => { refreshPromise = null })

  return refreshPromise
}

/**
 * Creates an axios instance with the shared interceptors:
 * - request: adds `Authorization: Bearer <token>` from the access-token cookie (browser only);
 * - response: on 401 refreshes the token once and replays the request, then maps every error to ApiError.
 */
export function createHttpClient (baseURL: string, options: { auth?: boolean } = {}): AxiosInstance {
  const { auth = true } = options
  const client = axios.create({
    baseURL,
    timeout: 15_000,
    headers: { Accept: 'application/json', 'Content-Type': 'application/json' }
  })

  if (auth) {
    client.interceptors.request.use(config => {
      const token = typeof window === 'undefined' ? undefined : tokenStorage.getAccessToken()

      if (token) config.headers.set('Authorization', `Bearer ${token}`)
      return config
    })
  }

  client.interceptors.response.use(
    response => response,
    async error => {
      const config = error?.config as RetriableConfig | undefined

      if (auth && config && !config._retried && error?.response?.status === 401) {
        config._retried = true

        const token = await refreshAccessToken(baseURL)

        if (token) {
          config.headers.set('Authorization', `Bearer ${token}`)
          return client(config)
        }
      }

      return Promise.reject(toApiError(error))
    }
  )

  return client
}

/** Client for the external REST API configured in NEXT_PUBLIC_API_BASE_URL. */
export const apiClient = createHttpClient(process.env.NEXT_PUBLIC_API_BASE_URL?.trim() ?? '')

/** Client for this app's own route handlers under /api (used by the examples feature). */
export const localApiClient = createHttpClient('/api', { auth: false })
