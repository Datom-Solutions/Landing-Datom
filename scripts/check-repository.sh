#!/usr/bin/env bash
# Repository hygiene checks that do not require project dependencies.
set -euo pipefail

fail=0
error() {
  echo "::error::$*" >&2
  fail=1
}

required_files=(
  README.md
  LICENSE
  CONTRIBUTING.md
  CODE_OF_CONDUCT.md
  GOVERNANCE.md
  MAINTAINERS.md
  SECURITY.md
  CHANGELOG.md
  package.json
  package-lock.json
  .github/CODEOWNERS
  .github/dependabot.yml
  .github/workflows/ci.yml
  .github/workflows/security.yml
  .github/workflows/deploy.yml
)

for file in "${required_files[@]}"; do
  [[ -f "$file" ]] || error "Required file is missing: $file"
done

if git ls-files | grep -qE '(^|/)node_modules/'; then
  error "node_modules is tracked; remove it from git."
fi

if git ls-files | grep -E '(^|/)\.env($|\.)' | grep -vqE '\.env\.example$'; then
  error "An environment file is tracked; commit only .env.example."
fi

if git ls-files | grep -qE '(^|/)(id_rsa|id_ed25519|[^/]+\.(pem|key|p12|pfx))$'; then
  error "A private key or certificate is tracked."
fi

if git ls-files | grep -qE '(^|/)(\.DS_Store|Thumbs\.db)$'; then
  error "OS metadata files are tracked."
fi

if git grep -nE '^(<<<<<<<|=======|>>>>>>>)' -- . >/tmp/merge-markers.txt 2>/dev/null; then
  cat /tmp/merge-markers.txt >&2
  error "Merge conflict markers were found."
fi

while IFS= read -r -d '' file; do
  size="$(stat -c '%s' "$file")"
  if ((size > 5 * 1024 * 1024)); then
    error "Tracked file exceeds 5 MiB: $file ($size bytes)"
  fi
done < <(git ls-files -z)

for script in scripts/*.sh; do
  [[ -x "$script" ]] || error "Script is not executable: $script"
done

if ((fail)); then
  exit 1
fi
echo "Repository hygiene checks passed."
