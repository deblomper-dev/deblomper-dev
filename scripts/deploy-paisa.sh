#!/usr/bin/env bash
set -euo pipefail

sha=${SSH_ORIGINAL_COMMAND:-}
if [[ ! "$sha" =~ ^[0-9a-f]{40}$ ]]; then
  echo "Expected a full commit SHA; shell commands are not accepted." >&2
  exit 1
fi

cd -- "${1:?A deployment checkout is required}"
exec 9>.git/paisa-deploy.lock
flock -n 9

if [[ "$(git branch --show-current)" != main ]]; then
  echo "The deployment checkout must be on main." >&2
  exit 1
fi
if [[ -n "$(git status --porcelain)" ]]; then
  echo "The deployment checkout has local changes; refusing to overwrite them." >&2
  exit 1
fi
test -r .env

git fetch --no-tags origin main
if [[ "$(git rev-parse FETCH_HEAD)" != "$sha" ]]; then
  echo "This commit is no longer the latest main; refusing a stale deployment." >&2
  exit 1
fi
git merge --ff-only "$sha"

# Build before replacing the running service so build failures leave it online.
docker compose -p deblomperr build app
docker compose -p deblomperr up -d --no-build --no-deps --wait --wait-timeout 180 app
