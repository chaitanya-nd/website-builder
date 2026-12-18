#!/bin/sh
set -e
export NODE_ENV=production

echo "[website-builder] applying database migrations…"
pnpm migrate

# `next build` renders pages from the DB, so it has to run after migrations (i.e. here, not in the image).
if [ ! -f .next/BUILD_ID ]; then
  echo "[website-builder] building (first start, takes a few minutes)…"
  pnpm build
fi

echo "[website-builder] starting site + admin on :${PORT}"
exec pnpm start
