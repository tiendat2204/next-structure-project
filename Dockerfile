# Next.js 16, standalone output. NEXT_PUBLIC_* values are inlined into the client bundle at build time,
# so each environment (staging, production) builds its own image with its own --build-arg values.

ARG NODE_VERSION=24-alpine
# Matches the pnpm that wrote pnpm-lock.yaml, so --frozen-lockfile reads it the same way.
ARG PNPM_VERSION=10.12.1

# --- Stage 1: install dependencies -------------------------------
FROM node:${NODE_VERSION} AS deps
ARG PNPM_VERSION
RUN apk add --no-cache libc6-compat
WORKDIR /app
RUN corepack enable && corepack prepare pnpm@${PNPM_VERSION} --activate
COPY package.json pnpm-lock.yaml ./
RUN pnpm install --frozen-lockfile

# --- Stage 2: build ----------------------------------------------
FROM node:${NODE_VERSION} AS builder
ARG PNPM_VERSION
WORKDIR /app
RUN corepack enable && corepack prepare pnpm@${PNPM_VERSION} --activate

ARG NEXT_PUBLIC_API_BASE_URL
ARG NEXT_PUBLIC_SITE_URL
ARG NEXT_PUBLIC_SITE_NAME
ARG NEXT_PUBLIC_ACCESS_TOKEN_COOKIE
ARG NEXT_PUBLIC_REFRESH_TOKEN_COOKIE
ARG NEXT_PUBLIC_COOKIE_DOMAIN
ENV NEXT_PUBLIC_API_BASE_URL=$NEXT_PUBLIC_API_BASE_URL \
    NEXT_PUBLIC_SITE_URL=$NEXT_PUBLIC_SITE_URL \
    NEXT_PUBLIC_SITE_NAME=$NEXT_PUBLIC_SITE_NAME \
    NEXT_PUBLIC_ACCESS_TOKEN_COOKIE=$NEXT_PUBLIC_ACCESS_TOKEN_COOKIE \
    NEXT_PUBLIC_REFRESH_TOKEN_COOKIE=$NEXT_PUBLIC_REFRESH_TOKEN_COOKIE \
    NEXT_PUBLIC_COOKIE_DOMAIN=$NEXT_PUBLIC_COOKIE_DOMAIN \
    NEXT_TELEMETRY_DISABLED=1

COPY --from=deps /app/node_modules ./node_modules
COPY . .
# `build` runs ESLint first, then next build; a lint error fails the image.
RUN pnpm run build

# --- Stage 3: production runner ----------------------------------
FROM node:${NODE_VERSION} AS runner
WORKDIR /app
ENV NODE_ENV=production \
    NEXT_TELEMETRY_DISABLED=1 \
    PORT=3000 \
    HOSTNAME=0.0.0.0

RUN addgroup --system --gid 1001 nodejs \
 && adduser --system --uid 1001 nextjs

# The standalone output bundles the server and only the node_modules it needs.
COPY --from=builder --chown=nextjs:nodejs /app/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/.next/static ./.next/static
COPY --from=builder --chown=nextjs:nodejs /app/public ./public

USER nextjs
EXPOSE 3000

HEALTHCHECK --interval=30s --timeout=5s --start-period=20s --retries=3 \
  CMD wget -qO- "http://127.0.0.1:${PORT}/api/health" > /dev/null || exit 1

CMD ["node", "server.js"]
