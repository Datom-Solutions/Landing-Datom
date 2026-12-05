# Governance

This document describes how decisions are made in the Landing-Datom repository. It is
intentionally lightweight, but it makes ownership and escalation explicit.

## Roles

| Role               | Responsibilities                                                                                   |
| ------------------ | -------------------------------------------------------------------------------------------------- |
| Contributor        | Opens issues and pull requests, responds to review, follows the Code of Conduct.                   |
| Reviewer           | Reviews changes in an area of expertise; may be a contributor without merge rights.                |
| Maintainer         | Merges pull requests, manages releases, triages security reports, administers repository settings. |
| Release manager    | Rotates among maintainers; owns release notes, version tags, and rollback readiness.               |
| Security responder | Rotates among maintainers; owns private vulnerability reports and incident response.               |

Current maintainers are listed in [MAINTAINERS.md](MAINTAINERS.md).

## Decision making

1. **Lazy consensus.** Routine changes proceed when a code owner approves and CI passes.
2. **Escalation.** A maintainer may request a design discussion for changes that affect
   architecture, security, cost, or public behavior.
3. **Consensus with fallback.** If consensus is not reached, maintainers vote. A simple
   majority decides; ties defer to the repository owner, Datom Solutions.
4. **Record decisions.** Significant decisions are captured as Architecture Decision
   Records in [`docs/adr/`](docs/adr/).

## Change approval

- `main` is protected. Every change lands through a pull request with a code owner
  approval and all required checks green.
- Administrators cannot bypass protection.
- Emergency changes follow the hotfix and rollback runbooks. A post-incident review is
  required within two business days.

## Releases

- Releases follow [Semantic Versioning](https://semver.org/).
- Release managers update `CHANGELOG.md`, create an annotated `vX.Y.Z` tag, and confirm
  the release workflow and production deployment succeed.
- Release tags are immutable.

## Security

- Vulnerability reports are handled privately per [SECURITY.md](SECURITY.md).
- A security responder coordinates fixes, disclosure, and a post-incident review.
- Secrets are rotated immediately if exposure is suspected.

## Becoming a maintainer

A contributor may be nominated by an existing maintainer after demonstrating sustained,
high-quality contributions, sound review judgment, and adherence to the Code of Conduct.
Existing maintainers decide by consensus. Maintainer access is reviewed quarterly and
removed when inactive for six months or when responsibilities change.

## Amendments

Changes to this document require a pull request approved by all active maintainers.
