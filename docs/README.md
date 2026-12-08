# Documentation

Operational and architectural documentation for Landing-Datom.

| Document                                                              | Purpose                                                            |
| --------------------------------------------------------------------- | ------------------------------------------------------------------ |
| [Architecture](architecture.md)                                       | Source layout, conventions, and build/delivery model.              |
| [Design system](design/design-system.md)                              | Brand, visual language, components, motion, and accessibility.     |
| [Implementation prompt](design/implementation-prompt.md)              | Brief used to redesign the site against the design system.         |
| [Design QA](reviews/2026-12-design-qa.md)                             | Design review and reference-alignment notes.                       |
| [Repository settings](repository-settings.md)                         | Branch protection, environments, required checks, secrets, access. |
| [Cloudflare setup](runbooks/cloudflare-setup.md)                      | Create the Pages project and least-privilege API token.            |
| [Deployment](runbooks/deployment.md)                                  | How CI/CD builds and deploys, and how to verify a release.         |
| [Rollback](runbooks/rollback.md)                                      | Revert a bad deployment or release.                                |
| [Incident response](runbooks/incident-response.md)                    | Respond to leaked secrets or a compromised deployment.             |
| [Onboarding](runbooks/onboarding.md)                                  | First-day setup for contributors and maintainers.                  |
| [Penetration test](security/pentest-audit.md)                         | Security test matrix and results for the site application.         |
| [Site application review](reviews/2026-12-site-application-review.md) | Security and quality review of the site application pull request.  |
| [ADR 0001](adr/0001-record-architecture-decisions.md)                 | Why we record architecture decisions.                              |
| [ADR 0002](adr/0002-trunk-based-development.md)                       | Trunk-based development and short-lived branches.                  |
| [ADR 0003](adr/0003-cloudflare-pages-deployment.md)                   | Cloudflare Pages delivery model.                                   |
| [ADR 0004](adr/0004-repository-automation-and-quality-gates.md)       | Required checks and application auto-detection.                    |
| [ADR 0005](adr/0005-test-strategy.md)                                 | Test layers, runner, and default suite scope.                      |

## Documentation rules

- Write for a new maintainer who joins six months from now.
- Prefer commands that can be copied and run.
- Update the relevant runbook in the same pull request as a process change.
- Record irreversible or cross-cutting decisions as an ADR.
- Keep secrets and customer data out of documentation.
