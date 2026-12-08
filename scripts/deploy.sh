#!/usr/bin/env bash
# Deploy a prebuilt directory to Cloudflare Pages with Wrangler.
set -euo pipefail

PROJECT="${CLOUDFLARE_PAGES_PROJECT:-landing-datom}"
PRODUCTION_BRANCH="${CLOUDFLARE_PRODUCTION_BRANCH:-main}"
DEPLOY_BRANCH="${DEPLOY_BRANCH:-main}"
BUILD_DIR="${BUILD_DIR:-dist}"
PROJECT="${PROJECT#./}"
BUILD_DIR="${BUILD_DIR#./}"

: "${CLOUDFLARE_API_TOKEN:?CLOUDFLARE_API_TOKEN is required}"
: "${CLOUDFLARE_ACCOUNT_ID:?CLOUDFLARE_ACCOUNT_ID is required}"

if [[ ! -d "$BUILD_DIR" ]]; then
  echo "::error::Build directory '$BUILD_DIR' does not exist."
  exit 1
fi

api="https://api.cloudflare.com/client/v4"
auth=(-H "Authorization: Bearer ${CLOUDFLARE_API_TOKEN}")

projects="$(curl -fsS "${auth[@]}" \
  "${api}/accounts/${CLOUDFLARE_ACCOUNT_ID}/pages/projects")"

if ! printf '%s' "$projects" | jq -e --arg name "$PROJECT" '.result[] | select(.name == $name)' >/dev/null; then
  echo "Creating Cloudflare Pages project '${PROJECT}'..."
  curl -fsS -X POST "${auth[@]}" -H 'Content-Type: application/json' \
    "${api}/accounts/${CLOUDFLARE_ACCOUNT_ID}/pages/projects" \
    --data "{\"name\":\"${PROJECT}\",\"production_branch\":\"${PRODUCTION_BRANCH}\"}" \
    >/dev/null
fi

echo "Deploying '${BUILD_DIR}' to Cloudflare Pages project '${PROJECT}' on branch '${DEPLOY_BRANCH}'..."
npx --no-install wrangler pages deploy "$BUILD_DIR" \
  --project-name "$PROJECT" \
  --branch "$DEPLOY_BRANCH" \
  --commit-dirty=true

slug="$(printf '%s' "$DEPLOY_BRANCH" | tr '[:upper:]' '[:lower:]' | sed -E 's/[^a-z0-9]+/-/g; s/^-+//; s/-+$//')"
if [[ "$DEPLOY_BRANCH" == "$PRODUCTION_BRANCH" ]]; then
  url="https://${PROJECT}.pages.dev"
else
  url="https://${slug}.${PROJECT}.pages.dev"
fi

echo "Deployment URL: ${url}"
if [[ -n "${GITHUB_OUTPUT:-}" ]]; then
  printf 'url=%s\n' "$url" >>"$GITHUB_OUTPUT"
fi
