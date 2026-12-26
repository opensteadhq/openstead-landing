#!/usr/bin/env bash
set -euo pipefail

export NEXT_PUBLIC_COMMIT_SHA="${NEXT_PUBLIC_COMMIT_SHA:-${RENDER_GIT_COMMIT:-${VERCEL_GIT_COMMIT_SHA:-$(git rev-parse HEAD)}}}"
if [[ -n "${INSTATUS_API_KEY:-}" ]]; then export INSTATUS_SOURCEMAPS=1; fi
env -u INSTATUS_API_KEY pnpm --filter www build
bash scripts/instatus.sh sourcemaps _next/static=apps/www/.next/static docs/_next/static=apps/docs/.next/static
