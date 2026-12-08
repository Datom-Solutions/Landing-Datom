# ADR 0003: Cloudflare Pages delivery

- Status: Accepted
- Date: 2026-12-05
- Owners: Maintainers

## Context

Datom needs a fast, globally available marketing site with isolated previews, low
operational overhead, and delivery through the Cloudflare account owned by Datom Solutions.

## Decision

Deploy the built site to **Cloudflare Pages** using GitHub Actions and Wrangler:

- CI builds the site once and uploads the build artifact.
- CD runs only after `CI` succeeds and downloads that exact artifact.
- Production deploys from `main` through the protected `production` environment.
- Same-repository pull requests deploy to an isolated `pr-<number>` preview branch.
- Fork pull requests never receive deployment secrets or deploy.
- CD never executes pull request code with secrets; it only publishes a prebuilt artifact.
- The Pages project is managed by Wrangler, not by Cloudflare's Git integration, so delivery
  is reproducible from the repository.

## Consequences

- One build per commit, with a clear chain from commit to artifact to deployment.
- Preview URLs are available for review.
- Cloudflare API token and account ID are required as secrets.
- The Cloudflare project must exist in the Datom Solutions account; it is created
  automatically on first deploy if the token has permission.

## Alternatives considered

- Cloudflare Pages native Git integration: simpler, but CD would live outside the
  repository and bypass the strict CI artifact chain.
- Workers static assets: more capable, but unnecessary for a static marketing site.
- Other hosts: rejected to stay within the Datom Cloudflare account.
