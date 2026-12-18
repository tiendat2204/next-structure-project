import type { NextConfig } from 'next'

/**
 * Lets next/image load images from the API host. Derived from the env var so each environment works without
 * editing this file.
 */
const apiRemotePattern = (() => {
  const configured = process.env.NEXT_PUBLIC_API_BASE_URL?.trim()

  if (!configured) return null

  try {
    const url = new URL(configured)

    return {
      protocol: url.protocol.replace(':', '') as 'http' | 'https',
      hostname: url.hostname,
      ...(url.port ? { port: url.port } : {})
    }
  } catch {
    return null
  }
})()

const nextConfig: NextConfig = {
  // Self-contained server in .next/standalone, used by the Dockerfile.
  output: 'standalone',
  // Stops next dev from writing an AGENTS.md into the project on every run.
  agentRules: false,
  images: {
    remotePatterns: apiRemotePattern ? [apiRemotePattern] : []
  },
  async headers () {
    return [
      {
        source: '/(.*)',
        headers: [
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'X-Frame-Options', value: 'DENY' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=(), browsing-topics=()' }
        ]
      }
    ]
  }
}

export default nextConfig
