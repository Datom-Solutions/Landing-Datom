# ADR 0004: Repository automation and quality gates

- Status: Accepted
- Date: 2026-12-05
- Owners: Maintainers

## Context

The repository must stay safe and green while it is documentation-only, then automatically
raise its quality bar when the site application lands. Contributors should get fast,
unambiguous feedback, and a single failing check should block merge.

## Decision

Use two aggregate required checks, `CI Success` and `Security Success`, backed by focused
jobs.

- `scripts/detect-app.sh` detects whether a deployable app exists.
- Repository jobs always run: hygiene, formatting, Markdown, spelling, YAML, workflows,
  links, secrets, and pull request titles.
- Application jobs run only when `package.json` has a `build` script.
- When an app exists, `lint` and `test` scripts are required, plus `typecheck` when
  TypeScript is configured.
- Security jobs cover CodeQL when code exists, dependency review, license policy,
  vulnerability scanning, SBOM, and workflow hardening.
- Aggregate gates fail on any failed or cancelled dependency and treat intentional skips as
  success.
- Actions are pinned to full commit SHAs, and SHA pinning is enforced in repository
  settings.

## Consequences

- The repository is green before the app exists without weakening future checks.
- Contributors get a single required check per domain instead of a brittle list.
- Adding an app requires a `build`, `lint`, and `test` script; the failure message says so.
- Workflow changes are reviewed and security-audited.

## Alternatives considered

- Requiring every individual job: noisy and brittle when jobs are intentionally skipped.
- Skipping CI while documentation-only: rejected; it would hide drift and supply-chain risk.
- Running application jobs unconditionally: rejected; they would fail before an app exists.
