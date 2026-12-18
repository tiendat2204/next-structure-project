import Cookies from 'js-cookie'
import { ACCESS_TOKEN_COOKIE, REFRESH_TOKEN_COOKIE } from '@/constants'

const cookieOptions: Cookies.CookieAttributes = {
  sameSite: 'lax',
  secure: typeof window !== 'undefined' && window.location.protocol === 'https:',
  domain: process.env.NEXT_PUBLIC_COOKIE_DOMAIN?.trim() || undefined
}

export const tokenStorage = {
  getAccessToken: () => Cookies.get(ACCESS_TOKEN_COOKIE),
  getRefreshToken: () => Cookies.get(REFRESH_TOKEN_COOKIE),
  set (tokens: { accessToken: string, refreshToken?: string }) {
    Cookies.set(ACCESS_TOKEN_COOKIE, tokens.accessToken, cookieOptions)
    if (tokens.refreshToken) Cookies.set(REFRESH_TOKEN_COOKIE, tokens.refreshToken, cookieOptions)
  },
  clear () {
    Cookies.remove(ACCESS_TOKEN_COOKIE, cookieOptions)
    Cookies.remove(REFRESH_TOKEN_COOKIE, cookieOptions)
  }
}
