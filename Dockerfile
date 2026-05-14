# ─── Stage 1: Install dependencies ───────────────────────────────────────────
FROM node:20-alpine AS deps
RUN corepack enable && corepack prepare pnpm@latest --activate
WORKDIR /app

COPY package.json pnpm-workspace.yaml ./
COPY ai-shop-hub/package.json ./ai-shop-hub/
COPY api-server/package.json ./api-server/
COPY lib/db/package.json ./lib/db/
COPY lib/api-client-react/package.json ./lib/api-client-react/
COPY lib/api-spec/package.json ./lib/api-spec/

# Install all dependencies
RUN pnpm install --frozen-lockfile --ignore-scripts 2>/dev/null || pnpm install --ignore-scripts

# ─── Stage 2: Build frontend ──────────────────────────────────────────────────
FROM deps AS build-frontend
WORKDIR /app
COPY . .

# Build shared libs first
RUN pnpm --filter @workspace/db build 2>/dev/null || true
RUN pnpm --filter @workspace/api-zod build 2>/dev/null || true
RUN pnpm --filter @workspace/api-client-react build 2>/dev/null || true

# Build frontend with default env vars
ENV NODE_ENV=production
ENV BASE_PATH=/
RUN pnpm --filter @workspace/ai-shop-hub build

# ─── Stage 3: Build backend ───────────────────────────────────────────────────
FROM build-frontend AS build-backend
RUN pnpm --filter @workspace/api-server build

# ─── Stage 4: Production image ────────────────────────────────────────────────
FROM node:20-alpine AS production
RUN corepack enable && corepack prepare pnpm@latest --activate
WORKDIR /app

# Copy package files
COPY package.json pnpm-workspace.yaml ./
COPY api-server/package.json ./api-server/
COPY lib/db/package.json ./lib/db/
COPY lib/api-client-react/package.json ./lib/api-client-react/
COPY lib/api-spec/package.json ./lib/api-spec/

# Install production deps only
RUN pnpm install --prod --ignore-scripts 2>/dev/null || true

# Copy built artifacts
COPY --from=build-backend /app/api-server/dist ./api-server/dist
COPY --from=build-frontend /app/ai-shop-hub/dist/public ./ai-shop-hub/dist/public

# Copy drizzle migrations if they exist
COPY --from=build-backend /app/drizzle ./drizzle 2>/dev/null || true

ENV NODE_ENV=production
ENV PORT=3000

EXPOSE 3000

CMD ["node", "--enable-source-maps", "./api-server/dist/index.mjs"]
