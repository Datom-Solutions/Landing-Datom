#!/usr/bin/env bash
# Fail only on high or critical npm vulnerabilities. Lower severities are tracked by
# Dependabot and do not block delivery.
set -euo pipefail

report="$(npm audit --json 2>/dev/null || true)"
if [[ -z "$report" ]]; then
  echo "::error::npm audit did not return a report."
  exit 1
fi

read -r high critical < <(
  jq -r '
    [
      ([.vulnerabilities[] | select(.severity == "high")] | length),
      ([.vulnerabilities[] | select(.severity == "critical")] | length)
    ] | @tsv
  ' <<<"$report"
)

echo "High vulnerabilities: ${high}"
echo "Critical vulnerabilities: ${critical}"

if ((high > 0 || critical > 0)); then
  echo "::error::High or critical vulnerabilities must be fixed before merge."
  exit 1
fi
