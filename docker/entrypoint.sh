#!/bin/sh
set -e
export NODE_ENV=production

if [ "$APP_MODE" = "platform" ]; then
  # The control plane has its own database and applies its schema itself; no CMS migrations here.
  echo "[website-builder] starting the platform console on :${PORT}"
  exec pnpm start
fi

echo "[website-builder] applying database migrations…"
pnpm migrate

echo "[website-builder] starting site + CMS on :${PORT}"
exec pnpm start
