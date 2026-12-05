# Repository Settings

This is the source of truth for repository configuration. Apply it with
`./scripts/setup-repo.sh` and verify it with `./scripts/verify-repo.sh`.

## Branches

`main` is the only long-lived branch. It is always releasable and protected.

| Rule                              | Setting                             |
| --------------------------------- | ----------------------------------- |
| Required approvals                | 1                                   |
| Code owner review                 | Required                            |
| Dismiss stale approvals           | Enabled                             |
| Require approval of the last push | Enabled                             |
| Required status checks            | `CI Success`, `Security Success`    |
| Strict status checks              | Enabled (branch must be up to date) |
| Conversation resolution           | Required                            |
| Linear history                    | Required                            |
| Signed commits                    | Required                            |
| Administrators                    | Enforced, cannot bypass             |
| Force pushes                      | Blocked                             |
| Branch deletion                   | Blocked                             |
| Merge method                      | Squash only                         |
| Auto-merge                        | Enabled                             |
| Delete branch after merge         | Enabled                             |

Because code owner review is required and administrators are enforced, a second maintainer
must approve every pull request. Both `@Datom-Solutions` and `@CRACK-X` are code owners.

Signed commits are satisfied by GitHub's squash-merge commit, which GitHub signs with its
web-flow key. Feature-branch commits do not need local GPG or SSH signing.

## Required checks

| Check              | Workflow       | What it proves                                                                                                                                        |
| ------------------ | -------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------- |
| `CI Success`       | `ci.yml`       | Hygiene, formatting, Markdown, spelling, YAML, workflows, links, secrets, PR title, and application lint, types, tests, and build when an app exists. |
| `Security Success` | `security.yml` | CodeQL when code exists, dependency review, license policy, vulnerability scan, SBOM, and workflow hardening.                                         |

`CI Success` and `Security Success` are aggregate gates. If any underlying job fails or is
cancelled, the gate fails. Intentionally skipped jobs (for example, application jobs before
the app exists) do not fail the gate.

## Application auto-detection

`scripts/detect-app.sh` decides whether application jobs run:

- An app exists when `package.json` has a `build` script.
- If source files exist without a `build` script, CI fails with a clear error.
- When an app exists, `lint` and `test` scripts are required. `typecheck` is required when
  `tsconfig.json` exists.
- The build output directory comes from `pages_build_output_dir` in `wrangler.toml` and
  defaults to `dist`.

This keeps the repository green while it is documentation-only and automatically raises the
bar when the site lands.

## Merge settings

- Squash merge only. Merge commits and rebase merges are disabled.
- Squash commit title comes from the pull request title.
- Squash commit message comes from the pull request body.
- Auto-delete head branches after merge.
- Auto-merge is enabled so authors can queue a merge once checks and review pass.
- Update-branch is enabled.

## Deployment environments

| Environment  | Branches                    | Protection                                                      |
| ------------ | --------------------------- | --------------------------------------------------------------- |
| `production` | Protected branches (`main`) | Required reviewers, self-review prevented, admins cannot bypass |
| `preview`    | Any branch                  | No reviewers; isolated Cloudflare preview URL                   |

Cloudflare secrets are stored at repository scope so both production and preview
deployments can authenticate. Production still requires environment approval before the
token is used. Preview deployments publish to a separate `pr-<number>` branch in Cloudflare
Pages.

## Secrets

| Secret                  | Scope      | Purpose                          |
| ----------------------- | ---------- | -------------------------------- |
| `CLOUDFLARE_API_TOKEN`  | Repository | Cloudflare Pages edit permission |
| `CLOUDFLARE_ACCOUNT_ID` | Repository | Cloudflare account identifier    |

Never commit these values. Create the token with the least privilege described in
[`runbooks/cloudflare-setup.md`](runbooks/cloudflare-setup.md).

## Actions hardening

- Default workflow token permission is read-only.
- GitHub Actions are pinned to full commit SHAs and SHA pinning is enforced.
- Third-party actions are limited to the minimum required set.
- Workflows declare per-job permissions.
- Workflows triggered by `workflow_run` execute trusted scripts from the default branch and
  never execute pull request code with deployment secrets.
- Pull request previews are only deployed for branches in this repository, not forks.

## Rulesets and tags

Release tags matching `v*` are protected against deletion and non-fast-forward updates.
Tags are immutable release records.

## Security features

- Secret scanning and push protection.
- Dependabot alerts and automated security fixes.
- Private vulnerability reporting.
- CodeQL default query suites: `security-extended` and `security-and-quality`.
- Dependency review on pull requests.
- SBOM generation on every security run and release.
- OpenSSF Scorecard published weekly.

## Access

| Role        | Members               | Permissions                       |
| ----------- | --------------------- | --------------------------------- |
| Owner       | `@Datom-Solutions`    | Admin                             |
| Maintainer  | `@CRACK-X`            | Write                             |
| Contributor | Invited collaborators | Write, through pull requests only |

Access is reviewed quarterly. Maintainer responsibilities are in
[`MAINTAINERS.md`](../MAINTAINERS.md).

## Verification

```bash
REPO=Datom-Solutions/Landing-Datom ./scripts/verify-repo.sh
gh api repos/Datom-Solutions/Landing-Datom/branches/main/protection
gh api repos/Datom-Solutions/Landing-Datom/environments
gh api repos/Datom-Solutions/Landing-Datom/rulesets
gh secret list --repo Datom-Solutions/Landing-Datom
```
