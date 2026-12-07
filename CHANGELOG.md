# Changelog

All notable changes to this repository are documented here.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and this
project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

### Added

- Repository governance: governance model, maintainers, code of conduct, and security
  policy.
- Strict CI pipeline with repository hygiene, formatting, Markdown, spelling, YAML and
  action linting, link checking, secret scanning, and pull request title validation.
- Security pipeline with CodeQL activation, dependency review, license policy,
  vulnerability scanning, and SBOM generation.
- Cloudflare Pages delivery gated on CI success, with production and preview environments.
- Release workflow, release notes configuration, Dependabot, issue templates, and
  CODEOWNERS.
- Architecture Decision Records and operational runbooks.
- Shared editor settings and extension recommendations for consistent local tooling.
- Source architecture guide and ADR 0005 defining the test strategy.

### Changed

- Replaced the documentation-only pipeline with application auto-detection so build, test,
  and deploy jobs activate when a `build` script is added.
- Reorganized tests into `tests/unit`, `tests/integration`, and `tests/e2e`; the default
  `npm test` now runs the unit and integration suites.
- Moved security and review reports under `docs/` and removed unused source assets.

### Security

- Enabled secret scanning push protection, private vulnerability reporting, Dependabot
  security updates, required code owner review, signed commits, and administrator-enforced
  branch protection.

## [0.1.0] - 2026-12-05

### Added

- Initial repository bootstrap under Datom Solutions.
