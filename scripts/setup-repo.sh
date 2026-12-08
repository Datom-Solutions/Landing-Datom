#!/usr/bin/env bash
# Apply professional repository settings, branch protection, and environments.
# Usage: REPO=Datom-Solutions/Landing-Datom ./scripts/setup-repo.sh
set -euo pipefail

REPO="${REPO:-Datom-Solutions/Landing-Datom}"
DEFAULT_BRANCH="${DEFAULT_BRANCH:-main}"
OWNER_USER="${OWNER_USER:-Datom-Solutions}"
MAINTAINER_USER="${MAINTAINER_USER:-CRACK-X}"
PAGES_PROJECT="${PAGES_PROJECT:-landing-datom}"

if ! gh auth status >/dev/null 2>&1; then
  echo "gh is not authenticated." >&2
  exit 1
fi

echo "Configuring ${REPO}..."

owner_id="$(gh api "users/${OWNER_USER}" --jq .id)"
maintainer_id="$(gh api "users/${MAINTAINER_USER}" --jq .id)"

# Repository features and merge strategy.
gh api --method PATCH "repos/${REPO}" --input - <<EOF
{
  "description": "Datom Solutions marketing site, delivery pipeline, and repository automation.",
  "homepage": "https://datom.solutions",
  "has_issues": true,
  "has_projects": false,
  "has_wiki": false,
  "has_discussions": true,
  "allow_squash_merge": true,
  "allow_merge_commit": false,
  "allow_rebase_merge": false,
  "allow_auto_merge": true,
  "delete_branch_on_merge": true,
  "allow_update_branch": true,
  "squash_merge_commit_title": "PR_TITLE",
  "squash_merge_commit_message": "PR_BODY",
  "security_and_analysis": {
    "secret_scanning": { "status": "enabled" },
    "secret_scanning_push_protection": { "status": "enabled" }
  }
}
EOF

gh api --method PUT "repos/${REPO}/vulnerability-alerts" >/dev/null 2>&1 || true
gh api --method PUT "repos/${REPO}/automated-security-fixes" >/dev/null 2>&1 || true
gh api --method PUT "repos/${REPO}/private-vulnerability-reporting" >/dev/null 2>&1 || true

gh api --method PUT "repos/${REPO}/topics" --input - <<EOF
{
  "names": [
    "datom-solutions",
    "landing-page",
    "marketing-site",
    "cloudflare-pages",
    "ci-cd",
    "security"
  ]
}
EOF

# Least-privilege Actions defaults and mandatory SHA pinning.
gh api --method PUT "repos/${REPO}/actions/permissions" --input - <<EOF
{
  "enabled": true,
  "allowed_actions": "all",
  "sha_pinning_required": true
}
EOF
gh api --method PUT "repos/${REPO}/actions/permissions/workflow" --input - <<EOF
{
  "default_workflow_permissions": "read",
  "can_approve_pull_request_reviews": false
}
EOF

# Maintainer collaborator. Override MAINTAINER_PERMISSION on accounts that allow admin.
gh api --method PUT "repos/${REPO}/collaborators/${MAINTAINER_USER}" \
  -f permission="${MAINTAINER_PERMISSION:-push}" >/dev/null

# Standard labels.
create_label() {
  gh label create "$1" --repo "$REPO" --color "$2" --description "$3" --force >/dev/null
}
create_label "breaking-change" "b60205" "Changes that break compatibility"
create_label "security" "d73a4a" "Security-related change"
create_label "dependencies" "0366d6" "Dependency update"
create_label "documentation" "0075ca" "Documentation change"
create_label "good first issue" "7057ff" "Good for newcomers"
create_label "help wanted" "008672" "Extra attention is needed"
create_label "triage" "fbca04" "Needs triage"
create_label "area/ci" "5319e7" "CI/CD and automation"
create_label "area/docs" "1d76db" "Documentation and runbooks"
create_label "area/infra" "0e8a16" "Cloudflare and infrastructure"
create_label "area/site" "c2e0c6" "Landing page application"

# Deployment environments.
gh api --method PUT "repos/${REPO}/environments/production" --input - <<EOF
{
  "wait_timer": 0,
  "prevent_self_review": true,
  "can_admins_bypass": false,
  "reviewers": [
    { "type": "User", "id": ${owner_id} },
    { "type": "User", "id": ${maintainer_id} }
  ],
  "deployment_branch_policy": {
    "protected_branches": true,
    "custom_branch_policies": false
  }
}
EOF

gh api --method PUT "repos/${REPO}/environments/preview" --input - <<EOF
{
  "wait_timer": 0,
  "prevent_self_review": false,
  "reviewers": [],
  "deployment_branch_policy": null
}
EOF

# Protected default branch. Required checks come from the CI and Security gates.
gh api --method PUT "repos/${REPO}/branches/${DEFAULT_BRANCH}/protection" --input - <<EOF
{
  "required_status_checks": {
    "strict": true,
    "contexts": ["CI Success", "Security Success"]
  },
  "enforce_admins": true,
  "restrictions": null,
  "required_pull_request_reviews": {
    "required_approving_review_count": 1,
    "dismiss_stale_reviews": true,
    "require_code_owner_reviews": true,
    "require_last_push_approval": true
  },
  "required_linear_history": true,
  "allow_force_pushes": false,
  "allow_deletions": false,
  "required_conversation_resolution": true,
  "required_signatures": true,
  "lock_branch": false,
  "allow_fork_syncing": false
}
EOF

# Immutable release tags.
ruleset_id="$(gh api "repos/${REPO}/rulesets" --jq '.[] | select(.name == "Protect release tags") | .id' | head -n1)"
ruleset_body="$(cat <<'EOF'
{
  "name": "Protect release tags",
  "target": "tag",
  "enforcement": "active",
  "conditions": {
    "ref_name": {
      "include": ["refs/tags/v*"],
      "exclude": []
    }
  },
  "rules": [
    { "type": "deletion" },
    { "type": "non_fast_forward" }
  ]
}
EOF
)"
if [[ -n "${ruleset_id:-}" ]]; then
  gh api --method PUT "repos/${REPO}/rulesets/${ruleset_id}" --input - <<<"$ruleset_body" >/dev/null
else
  gh api --method POST "repos/${REPO}/rulesets" --input - <<<"$ruleset_body" >/dev/null
fi

echo "Repository settings applied."
echo "Next: add CLOUDFLARE_API_TOKEN and CLOUDFLARE_ACCOUNT_ID secrets, and accept the"
echo "collaborator invitation for ${MAINTAINER_USER} if it is pending."
