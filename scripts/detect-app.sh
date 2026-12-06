#!/usr/bin/env bash
# Detect whether a deployable application exists and emit CI outputs.
set -euo pipefail

output() {
  local key="$1" value="$2"
  printf '%s=%s\n' "$key" "$value"
  if [[ -n "${GITHUB_OUTPUT:-}" ]]; then
    printf '%s=%s\n' "$key" "$value" >>"$GITHUB_OUTPUT"
  fi
}

has_build=false
has_lint=false
has_typecheck=false
has_test=false
build_dir="dist"
source_present=false
missing_scripts=""

if [[ -f package.json ]]; then
  read -r has_build has_lint has_typecheck has_test < <(
    node -e '
      const p = require("./package.json");
      const s = p.scripts || {};
      console.log(
        [Boolean(s.build), Boolean(s.lint), Boolean(s.typecheck), Boolean(s.test)]
          .map(String)
          .join(" ")
      );
    '
  )
fi

for dir in src app pages lib components functions workers; do
  if [[ -d "$dir" ]]; then
    source_present=true
    break
  fi
done
for file in index.html astro.config.mjs astro.config.ts next.config.js next.config.mjs \
  next.config.ts vite.config.js vite.config.ts; do
  if [[ -f "$file" ]]; then
    source_present=true
    break
  fi
done

if [[ -f wrangler.toml ]]; then
  configured_dir="$(sed -n 's/^[[:space:]]*pages_build_output_dir[[:space:]]*=[[:space:]]*"\{0,1\}\([^"#]*\)"\{0,1\}.*/\1/p' wrangler.toml | head -n1 | tr -d '[:space:]')"
  if [[ -n "${configured_dir:-}" ]]; then
    build_dir="${configured_dir#./}"
  fi
fi

if [[ "$has_build" == "true" ]]; then
  for required in has_lint has_test; do
    if [[ "${!required:-false}" != "true" ]]; then
      missing_scripts="${missing_scripts}${missing_scripts:+,}${required#has_}"
    fi
  done
  if [[ -f tsconfig.json && "$has_typecheck" != "true" ]]; then
    missing_scripts="${missing_scripts}${missing_scripts:+,}typecheck"
  fi
elif [[ "$source_present" == "true" ]]; then
  missing_scripts="build"
fi

output has_app "$has_build"
output has_lint "$has_lint"
output has_typecheck "$has_typecheck"
output has_test "$has_test"
output has_source "$source_present"
output build_dir "$build_dir"
output missing_scripts "$missing_scripts"

if [[ "$has_build" == "true" ]]; then
  echo "Application detected. Build output: $build_dir"
else
  echo "No application build script detected. Application jobs will be skipped."
fi
if [[ -n "$missing_scripts" ]]; then
  echo "::error::Application source or scripts are incomplete. Missing: $missing_scripts"
  exit 1
fi
