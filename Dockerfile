# Multi-stage Dockerfile for Next.js + Prisma (SQLite)
# Uses the same Node LTS baseline defined in .nvmrc.

FROM node:24-alpine AS base
WORKDIR /app
ENV NEXT_TELEMETRY_DISABLED=1

# Install dependencies without running lifecycle scripts.
FROM base AS deps
RUN apk add --no-cache libc6-compat
COPY package.json package-lock.json* ./
RUN npm ci --ignore-scripts

# Build the app and generate Prisma Client.
FROM deps AS builder
COPY . .
RUN npx prisma generate
RUN npm run build
RUN npm prune --omit=dev || true

# Final runtime image.
FROM node:24-alpine AS runner
WORKDIR /app
ENV NODE_ENV=production
ENV NEXT_TELEMETRY_DISABLED=1

# Copy build artifacts and runtime dependencies.
COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/.next ./.next
COPY --from=builder /app/public ./public
COPY --from=builder /app/package.json ./package.json
COPY --from=builder /app/prisma ./prisma

# SQLite data directory.
RUN mkdir -p /data \
  && chown -R node:node /data

USER node
EXPOSE 3000

# Run Prisma migrations on container start, then start Next.js.
CMD sh -c "npx prisma migrate deploy && npm run start"
