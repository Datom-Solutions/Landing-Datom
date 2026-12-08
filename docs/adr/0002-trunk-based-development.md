# ADR 0002: Trunk-based development

- Status: Accepted
- Date: 2026-12-05
- Owners: Maintainers

## Context

Long-lived branches and merge commits make integration risky, slow review, and obscure the
history of a small, frequently deployed marketing site.

## Decision

Use trunk-based development:

- `main` is always releasable and protected.
- Work happens in short-lived branches named by type (`feat/`, `fix/`, `docs/`, and so on).
- Pull requests are squash-merged with a Conventional Commit title.
- Feature flags, not long-lived branches, hide incomplete work.
- Releases are tagged from `main` with Semantic Versioning.

Required checks and code owner review are enforced before merge. Administrators cannot
bypass protection.

## Consequences

- Small, frequent integration reduces merge risk.
- History on `main` is linear and readable.
- Incomplete work must be safe to deploy behind a flag.
- Contributors must keep branches current and rebase rather than merge `main`.

## Alternatives considered

- Git Flow with `develop` and release branches: rejected as unnecessary for a continuously
  deployed marketing site.
- Direct pushes: rejected because they bypass review and checks.
