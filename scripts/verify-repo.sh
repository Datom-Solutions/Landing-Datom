#!/usr/bin/env bash
# Verify the expected repository, protection, and deployment configuration.
set -euo pipefail

REPO="${REPO:-Datom-Solutions/Landing-Datom}"
DEFAULT_BRANCH="${DEFAULT_BRANCH:-main}"
fail=0

check() {
  local description="$1" actual="$2" expected="$3"
  if [[ "$actual" == "$expected" ]]; then
    printf 'ok   %s\n' "$description"
  else
    printf 'FAIL %s (expected %s, got %s)\n' "$description" "$expected" "$actual"
    fail=1
  fi
}

protection="$(gh api "repos/${REPO}/branches/${DEFAULT_BRANCH}/protection")"
check "admin enforcement" "$(jq -r '.enforce_admins.enabled' <<<"$protection")" "true"
check "strict status checks" "$(jq -r '.required_status_checks.strict' <<<"$protection")" "true"
check "linear history" "$(jq -r '.required_linear_history.enabled' <<<"$protection")" "true"
check "signed commits" "$(jq -r '.required_signatures.enabled' <<<"$protection")" "true"
check "conversation resolution" \
  "$(jq -r '.required_conversation_resolution.enabled' <<<"$protection")" "true"
check "force pushes blocked" "$(jq -r '.allow_force_pushes.enabled' <<<"$protection")" "false"
check "deletions blocked" "$(jq -r '.allow_deletions.enabled' <<<"$protection")" "false"
check "code owner review" \
  "$(jq -r '.required_pull_request_reviews.require_code_owner_reviews' <<<"$protection")" "true"
check "approvals required" \
  "$(jq -r '.required_pull_request_reviews.required_approving_review_count' <<<"$protection")" "1"

checks="$(jq -r '.required_status_checks.contexts[]' <<<"$protection" | sort | paste -sd ',' -)"
check "required checks" "$checks" "CI Success,Security Success"

repo="$(gh api "repos/${REPO}")"
check "squash merge" "$(jq -r '.allow_squash_merge' <<<"$repo")" "true"
check "merge commits disabled" "$(jq -r '.allow_merge_commit' <<<"$repo")" "false"
check "rebase disabled" "$(jq -r '.allow_rebase_merge' <<<"$repo")" "false"
check "auto-delete branches" "$(jq -r '.delete_branch_on_merge' <<<"$repo")" "true"
check "auto-merge" "$(jq -r '.allow_auto_merge' <<<"$repo")" "true"
check "discussions" "$(jq -r '.has_discussions' <<<"$repo")" "true"

actions="$(gh api "repos/${REPO}/actions/permissions")"
check "actions SHA pinning" "$(jq -r '.sha_pinning_required' <<<"$actions")" "true"
workflow_permissions="$(gh api "repos/${REPO}/actions/permissions/workflow")"
check "default token read-only" \
  "$(jq -r '.default_workflow_permissions' <<<"$workflow_permissions")" "read"

envs="$(gh api "repos/${REPO}/environments" --jq '.environments[].name' | sort | paste -sd ',' -)"
check "deployment environments" "$envs" "preview,production"

production_env="$(gh api "repos/${REPO}/environments/production")"
check "production admin bypass" "$(jq -r '.can_admins_bypass' <<<"$production_env")" "false"
check "production self-review prevented" \
  "$(jq -r '[.protection_rules[]? | select(.type == "required_reviewers") | .prevent_self_review][0]' <<<"$production_env")" \
  "true"
reviewers="$(jq -r '[.protection_rules[]? | select(.type == "required_reviewers") | .reviewers[].reviewer.login] | sort | join(",")' <<<"$production_env")"
check "production reviewers" "$reviewers" "CRACK-X,Datom-Solutions"

rulesets="$(gh api "repos/${REPO}/rulesets" --jq '.[].name' | sort | paste -sd ',' -)"
if grep -q "Protect release tags" <<<"$rulesets"; then
  printf 'ok   release tag ruleset\n'
else
  printf 'FAIL release tag ruleset is missing\n'
  fail=1
fi

secrets="$(gh secret list --repo "$REPO" --json name --jq '.[].name' | sort | paste -sd ',' -)"
for required in CLOUDFLARE_API_TOKEN CLOUDFLARE_ACCOUNT_ID; do
  if grep -q "$required" <<<"$secrets"; then
    printf 'ok   secret %s\n' "$required"
  else
    printf 'WARN secret %s is not configured yet\n' "$required"
  fi
done

if ((fail)); then
  echo "Repository verification failed." >&2
  exit 1
fi
echo "Repository verification passed."
