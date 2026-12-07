# Datom Landing Page

[![CI](https://github.com/Datom-Solutions/Landing-Datom/actions/workflows/ci.yml/badge.svg)](https://github.com/Datom-Solutions/Landing-Datom/actions/workflows/ci.yml)
[![Security](https://github.com/Datom-Solutions/Landing-Datom/actions/workflows/security.yml/badge.svg)](https://github.com/Datom-Solutions/Landing-Datom/actions/workflows/security.yml)
[![CodeQL](https://github.com/Datom-Solutions/Landing-Datom/actions/workflows/security.yml/badge.svg)](https://github.com/Datom-Solutions/Landing-Datom/actions/workflows/security.yml)
[![License](https://img.shields.io/badge/license-proprietary-blue.svg)](LICENSE)

The public marketing site for **Datom Solutions**, a software engineering partner that
solves operational problems with tailored technology.

> **Repository status:** the site application is in place and CI enforces formatting, lint,
> tests, and build on every pull request. `main` is protected, and production deploys run
> through a reviewer-approved environment.

## Principles

- **Trunk-based development.** `main` is always releasable. Work happens in short-lived
  branches and lands through reviewed pull requests.
- **Everything is checked.** Formatting, documentation, spelling, links, workflows,
  secrets, vulnerabilities, licenses, lint, tests, and builds.
- **Everything is documented.** Architecture decisions, runbooks, and repository settings
  live next to the code.
- **Least privilege by default.** Workflows use read-only tokens unless a job needs more.
  Deployment secrets are exposed only to trusted deployment jobs; pull request code never
  receives them, and production still requires environment approval.
- **No surprises.** Every gate is reproducible locally with `npm ci && npm run lint`.

## Repository layout

```text
.
├── .github/
│   ├── CODEOWNERS                 # Required reviewers per path
│   ├── ISSUE_TEMPLATE/            # Structured bug reports and feature requests
│   ├── actions/setup/             # Composite Node.js setup action
│   ├── workflows/                 # CI, security, scorecard, deployment, release
│   ├── dependabot.yml             # Weekly dependency updates
│   └── codeql-config.yml          # CodeQL scope and query suites
├── docs/
│   ├── adr/                       # Architecture Decision Records
│   ├── runbooks/                  # Deployment, rollback, Cloudflare setup
│   ├── security/                  # Security assessments
│   ├── reviews/                   # Pull request review artifacts
│   ├── architecture.md            # Source layout and conventions
│   └── repository-settings.md     # Branch protection, environments, secrets
├── public/                        # Static files served by URL (brand, team, work)
├── scripts/                       # Reproducible repository automation
├── src/
│   ├── animations/                # GSAP configuration
│   ├── components/                # layout, sections, ui, reactbits, webgl
│   ├── context/                   # Theme and language providers
│   ├── data/                      # Site content
│   ├── hooks/                     # Reusable React hooks
│   └── styles/                    # Global styles and design tokens
├── tests/
│   ├── unit/                      # Isolated unit tests
│   ├── integration/               # Cross-module tests
│   └── e2e/                       # Browser journeys (opt-in)
├── .vscode/                       # Shared editor settings and extensions
├── .editorconfig
├── .gitattributes
├── .gitignore
├── .nvmrc
├── CONTRIBUTING.md
├── CODE_OF_CONDUCT.md
├── GOVERNANCE.md
├── MAINTAINERS.md
├── SECURITY.md
├── CHANGELOG.md
├── index.html
├── package.json
├── vite.config.js
├── wrangler.toml
└── LICENSE
```

## Local development

Requirements: Node.js 24 (see `.nvmrc`) and npm 11.

```bash
npm ci
npm run lint          # format, markdown, spelling, YAML
npm run lint:links    # optional network link check
npm run format        # apply formatting
```

Once dependencies are installed, the standard scripts are:

```bash
npm run lint          # lint the app and the repository
npm run typecheck     # TypeScript, if applicable
npm test              # unit + integration suite (CI-safe, no watch)
npm run build         # production build into the configured output directory
```

## CI/CD

```mermaid
flowchart LR
  PR[Pull request] --> CI[CI: quality, docs, secrets, app checks]
  CI --> Security[Security: CodeQL, deps, licenses, SBOM]
  CI -->|success| Gate[CI Success]
  Security -->|success| SecGate[Security Success]
  Gate --> Review[Code owner review]
  SecGate --> Review
  Review -->|squash merge, signed| Main[main]
  Main -->|CI success| CD[Cloudflare Pages deploy]
  CD --> Prod[Production]
  CI -->|same-repo PR success| Preview[Preview deployment]
```

- **CI** (`.github/workflows/ci.yml`) is the single required status check `CI Success`.
  It runs repository hygiene, formatting, Markdown linting, spelling, YAML/action linting,
  link checking, secret scanning, PR title validation, and — when an app exists — app
  lint, typecheck, tests, and build.
- **Security** (`.github/workflows/security.yml`) is the required check `Security Success`.
  It runs CodeQL when JavaScript/TypeScript exists, dependency review on pull requests,
  license policy, filesystem vulnerability scanning, and SBOM generation.
- **Deploy** (`.github/workflows/deploy.yml`) runs only after CI succeeds. It downloads the
  CI-built artifact and deploys it to Cloudflare Pages. Production uses the protected
  `production` environment; same-repository pull requests get isolated preview URLs.
- **Release** (`.github/workflows/release.yml`) publishes signed release notes and an SBOM
  when a `v*.*.*` tag is pushed.

## Deployment

Production deploys to **Cloudflare Pages**. The repository expects two repository-level
secrets so both production and preview deployments can authenticate:

| Secret                  | Purpose                                                     |
| ----------------------- | ----------------------------------------------------------- |
| `CLOUDFLARE_API_TOKEN`  | Scoped Cloudflare API token with **Cloudflare Pages: Edit** |
| `CLOUDFLARE_ACCOUNT_ID` | Cloudflare account that owns the Pages project              |

See [`docs/runbooks/cloudflare-setup.md`](docs/runbooks/cloudflare-setup.md) and
[`docs/runbooks/deployment.md`](docs/runbooks/deployment.md).

## Branching and releases

- Branch from `main`; use `feat/`, `fix/`, `docs/`, `refactor/`, `perf/`, `test/`,
  `build/`, `ci/`, `chore/`, `security/`, or `hotfix/` prefixes.
- Use [Conventional Commits](https://www.conventionalcommits.org/). Pull request titles are
  validated in CI and become the squash-merge commit message.
- Releases use [Semantic Versioning](https://semver.org/) tags and are documented in
  [`CHANGELOG.md`](CHANGELOG.md).
- `main` requires review by a code owner, passing required checks, resolved conversations,
  linear history, and signed commits. Administrators are not exempt.

## Security

Report vulnerabilities privately through GitHub Security Advisories or
**<datom.solutions@gmail.com>**. Do not open a public issue. See [`SECURITY.md`](SECURITY.md).

## Contributing

Read [`CONTRIBUTING.md`](CONTRIBUTING.md) and [`CODE_OF_CONDUCT.md`](CODE_OF_CONDUCT.md)
before opening a pull request. Governance and maintainer responsibilities are described in
[`GOVERNANCE.md`](GOVERNANCE.md) and [`MAINTAINERS.md`](MAINTAINERS.md).

## License

Proprietary. Copyright © Datom Solutions. All rights reserved. See [`LICENSE`](LICENSE).
