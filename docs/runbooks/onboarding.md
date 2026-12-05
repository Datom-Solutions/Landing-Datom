# Contributor Onboarding

## Access

1. Enable two-factor authentication on GitHub.
2. Ask a maintainer for write access. Write access always works through pull requests; direct
   pushes to `main` are blocked.
3. Install Git, Node.js 24, and npm 11.
4. Optional: install the GitHub CLI (`gh`) for issues and pull requests.

## Local setup

```bash
git clone https://github.com/Datom-Solutions/Landing-Datom.git
cd Landing-Datom
npm ci
npm run lint
git config commit.template .gitmessage
```

Husky installs local hooks during `npm ci`:

- `pre-commit` formats and lints staged files.
- `commit-msg` validates Conventional Commits.
- `pre-push` runs the full local lint.

## First contribution

1. Read [CONTRIBUTING.md](../../CONTRIBUTING.md), [GOVERNANCE.md](../../GOVERNANCE.md), and
   the [Code of Conduct](../../CODE_OF_CONDUCT.md).
2. Pick an issue labeled `good first issue` or open a discussion for a proposal.
3. Create a branch: `git switch -c feat/short-description`.
4. Make a focused change with tests and documentation.
5. Run `npm run lint` and, when applicable, `npm run typecheck`, `npm test`, and
   `npm run build`.
6. Open a pull request using the template. A code owner is requested automatically.
7. Address review comments and keep the branch current with `main`.

## What reviewers expect

- The change solves one problem and is easy to read.
- Tests fail without the fix and pass with it.
- Documentation and runbooks are updated.
- No secrets, credentials, or customer data are committed.
- The pull request title follows Conventional Commits.

## Useful reading

- [Repository settings](../repository-settings.md)
- [Deployment](../runbooks/deployment.md)
- [Security policy](../../SECURITY.md)
- [Architecture decisions](../adr/)
