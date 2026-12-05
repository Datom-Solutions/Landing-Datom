# Security Policy

## Reporting a vulnerability

**Do not open a public issue, discussion, or pull request for a suspected vulnerability.**

Report privately using either channel:

1. **GitHub Security Advisories** — open a private report at
   <https://github.com/Datom-Solutions/Landing-Datom/security/advisories/new>.
2. **Email** — `datom.solutions@gmail.com` with the subject `SECURITY: Landing-Datom`.

Include:

- A description of the issue and the affected component.
- Reproduction steps or a proof of concept.
- Potential impact and any known exploitation.
- Suggested remediation, if available.
- Whether you wish to be credited.

## Response targets

| Stage                  | Target                                         |
| ---------------------- | ---------------------------------------------- |
| Acknowledgment         | 2 business days                                |
| Initial assessment     | 5 business days                                |
| Critical fix           | 7 days                                         |
| High fix               | 14 days                                        |
| Medium fix             | 30 days                                        |
| Low fix                | 90 days                                        |
| Coordinated disclosure | After the fix is deployed, by mutual agreement |

We will keep you informed of progress and credit reporters who request it.

## Scope

In scope:

- The Landing-Datom repository, workflows, scripts, and configuration.
- The deployed Cloudflare Pages site and its security headers.
- Supply-chain and deployment configuration.

Out of scope:

- Denial-of-service testing, spam, or social engineering.
- Vulnerabilities in third-party services that should be reported upstream.
- Automated scanner output without a demonstrated impact.

## Safe harbor

We support good-faith security research. We will not pursue legal action for research that
respects privacy, avoids data destruction, and follows this policy. Do not access, modify,
or exfiltrate data that is not yours.

## Security controls

- Branch protection on `main`: code owner review, required checks, signed commits,
  linear history, no force pushes or deletions, administrators included.
- Required checks: `CI Success` and `Security Success`.
- CODEOWNERS review for all paths.
- Dependabot alerts, automated security updates, and grouped weekly updates.
- Secret scanning with push protection.
- Private vulnerability reporting.
- CodeQL (when JavaScript/TypeScript is present), dependency review, license policy,
  filesystem vulnerability scanning, and SBOM generation.
- Least-privilege workflow permissions and pinned third-party actions.
- Cloudflare credentials restricted to the protected `production` environment.

## Secrets

- Never commit credentials, tokens, private keys, or `.env` files.
- Use GitHub Actions secrets and environments.
- Cloudflare API tokens must be scoped to **Cloudflare Pages: Edit** for the Datom account
  only.
- Rotate a secret immediately if exposure is suspected, then follow the incident process in
  [`docs/runbooks/incident-response.md`](docs/runbooks/incident-response.md).

## Supported versions

The deployed site is continuously delivered from `main`. Only the current release and the
latest commit on `main` are supported. Older tags are retained for audit but are not
patched.

## Recognition

Responsible reporters are credited in the release notes and, with permission, in this
document.
