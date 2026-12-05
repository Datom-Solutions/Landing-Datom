# Contributing to Landing-Datom

Thank you for contributing. This repository is maintained by Datom Solutions and follows
a trunk-based, review-first workflow. By participating, you agree to the
[Code of Conduct](CODE_OF_CONDUCT.md).

## Quick start

```bash
git clone https://github.com/Datom-Solutions/Landing-Datom.git
cd Landing-Datom
npm ci
npm run lint
git switch -c feat/short-description
```

Requirements: Git 2.30+, Node.js 20 (`.nvmrc`), npm 10.

## Branch naming

| Type          | Prefix      | Example                     |
| ------------- | ----------- | --------------------------- |
| Feature       | `feat/`     | `feat/hero-section`         |
| Bug fix       | `fix/`      | `fix/mobile-navigation`     |
| Documentation | `docs/`     | `docs/deployment-runbook`   |
| Refactor      | `refactor/` | `refactor/header-layout`    |
| Performance   | `perf/`     | `perf/image-loading`        |
| Tests         | `test/`     | `test/contact-form`         |
| Build         | `build/`    | `build/vite-config`         |
| CI            | `ci/`       | `ci/pin-actions`            |
| Chore         | `chore/`    | `chore/update-dependencies` |
| Security      | `security/` | `security/csp-headers`      |
| Hotfix        | `hotfix/`   | `hotfix/broken-link`        |

Branches are short-lived. Rebase on `main` rather than merging `main` into a feature
branch. Branches are deleted automatically after merge.

## Commit messages

Use [Conventional Commits](https://www.conventionalcommits.org/):

```text
<type>(<optional scope>): <description>

[optional body]

[optional footer]
```

Allowed types: `feat`, `fix`, `docs`, `style`, `refactor`, `perf`, `test`, `build`, `ci`,
`chore`, `revert`, `security`.

Examples:

```text
feat(hero): add primary call to action
fix(nav): close mobile menu on route change
security(deps): update vite to address CVE-2026-0000
```

Pull request titles are validated by CI and become the squash-merge commit message.

## Pull requests

1. Keep the change focused. Prefer under 400 changed lines.
2. Fill in the pull request template completely.
3. Link the issue with `Fixes #123` or `Relates to #123`.
4. Ensure `npm run lint` passes locally.
5. Add or update tests and documentation with the change.
6. Request review from a code owner (automatically assigned by `CODEOWNERS`).
7. Resolve every review conversation before merging.

Required before merge:

- One approving review from a code owner.
- `CI Success` and `Security Success` checks passing.
- Branch up to date with `main` (strict status checks).
- No unresolved conversations.
- Signed commit (GitHub signs squash merges automatically).
- Linear history (squash merge only).

Direct pushes to `main` are blocked, including for administrators.

## Definition of done

- [ ] Behavior is covered by tests (when application code exists).
- [ ] `npm run lint`, `npm run typecheck`, `npm test`, and `npm run build` pass as
      applicable.
- [ ] Documentation is updated (README, docs, ADR, or runbook).
- [ ] No secrets, credentials, or personal data are committed.
- [ ] Accessibility and responsive behavior were checked for UI changes.
- [ ] Security impact was considered and noted in the pull request.

## Application conventions

When the site application lands, CI expects these scripts in `package.json`:

| Script      | Contract                                                         |
| ----------- | ---------------------------------------------------------------- |
| `lint`      | Non-interactive; exits non-zero on findings.                     |
| `typecheck` | TypeScript project check, if TypeScript is used.                 |
| `test`      | Non-interactive, CI-safe test run (no watch mode).               |
| `build`     | Produces the deployable site in the configured output directory. |

The build output directory is read from `wrangler.toml`
(`pages_build_output_dir`) and defaults to `dist`. Changing it requires updating that
file so CI and CD stay aligned.

## Security

Never report vulnerabilities in a public issue. Follow [SECURITY.md](SECURITY.md).

Do not commit:

- API keys, tokens, passwords, private keys, or `.env` files.
- Customer data or production database dumps.
- Generated build output or dependency directories.

Use GitHub Actions secrets and environments for delivery credentials.

## Contributions and ownership

By submitting a contribution, you confirm that you have the right to do so and assign to
Datom Solutions all rights, title, and interest in the contribution, consistent with
[LICENSE](LICENSE). Discuss larger proposals in an issue before writing significant code.

## Questions

Open a discussion or contact the maintainers listed in [MAINTAINERS.md](MAINTAINERS.md).
