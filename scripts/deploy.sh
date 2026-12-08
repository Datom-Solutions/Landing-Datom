#!/usr/bin/env bash
# Deploy a prebuilt directory to Cloudflare Pages with Wrangler.
set -euo pipefail

# Read project name from wrangler.toml
if [[ -f "wrangler.toml" ]]; then
  PROJECT="$(sed -n 's/^[[:space:]]*name[[:space:]]*=[[:space:]]*"\([^"]*\)".*/\1/p' wrangler.toml | head -n1)"
  PROJECT="${PROJECT:-datom-solutions}"
else
  PROJECT="datom-solutions"
fi

PROJECT="${CLOUDFLARE_PAGES_PROJECT:-$PROJECT}"
PRODUCTION_BRANCH="${CLOUDFLARE_PRODUCTION_BRANCH:-main}"
DEPLOY_BRANCH="${DEPLOY_BRANCH:-main}"
BUILD_DIR="${BUILD_DIR:-dist}"
PROJECT="${PROJECT#./}"
BUILD_DIR="${BUILD_DIR#./}"

# Support both API Token (CLOUDFLARE_API_TOKEN) and Global API Key (CLOUDFLARE_API_KEY + CLOUDFLARE_EMAIL)
if [[ -n "${CLOUDFLARE_API_TOKEN:-}" ]]; then
  auth=(-H "Authorization: Bearer ${CLOUDFLARE_API_TOKEN}")
elif [[ -n "${CLOUDFLARE_API_KEY:-}" && -n "${CLOUDFLARE_EMAIL:-}" ]]; then
  auth=(-H "X-Auth-Email: ${CLOUDFLARE_EMAIL}" -H "X-Auth-Key: ${CLOUDFLARE_API_KEY}")
else
  echo "::error::Either CLOUDFLARE_API_TOKEN or both CLOUDFLARE_API_KEY and CLOUDFLARE_EMAIL are required"
  exit 1
fi

: "${CLOUDFLARE_ACCOUNT_ID:?CLOUDFLARE_ACCOUNT_ID is required}"

if [[ ! -d "$BUILD_DIR" ]]; then
  echo "::error::Build directory '$BUILD_DIR' does not exist."
  exit 1
fi

api="https://api.cloudflare.com/client/v4"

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
