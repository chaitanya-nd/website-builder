# syntax=docker/dockerfile:1
# ONE image for everything: the superadmin platform (APP_MODE=platform) and every client site (APP_MODE=site).
# It is compiled once WITHOUT a database; each container gets its own DATABASE_URL, secrets and domain at run time.
FROM node:22-alpine
RUN apk add --no-cache libc6-compat docker-cli postgresql-client tar && corepack enable
WORKDIR /app

COPY package.json pnpm-lock.yaml ./
RUN --mount=type=cache,target=/root/.local/share/pnpm/store pnpm install --frozen-lockfile

COPY . .
RUN pnpm run tinymce:copy && chmod +x docker/entrypoint.sh

ARG APP_VERSION=dev
ENV APP_VERSION=${APP_VERSION} NEXT_TELEMETRY_DISABLED=1 PORT=3100 HOSTNAME=0.0.0.0
# Build-time only: no database is reachable, so database-backed routes render on request instead of at build time.
RUN WB_BUILD_NO_DB=1 PAYLOAD_SECRET=build-only DATABASE_URL=postgres://build:build@127.0.0.1:1/none NODE_OPTIONS=--max-old-space-size=4096 pnpm build

EXPOSE 3100
ENTRYPOINT ["docker/entrypoint.sh"]
