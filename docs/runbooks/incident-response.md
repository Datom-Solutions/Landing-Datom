# Incident Response Runbook

Use this runbook for leaked credentials, unauthorized repository access, a compromised
workflow, or a malicious deployment.

## 1. Contain

- **Leaked Cloudflare token:** revoke it in Cloudflare **My Profile → API Tokens**, then
  create a replacement and update `CLOUDFLARE_API_TOKEN`.
- **Leaked GitHub token or collaborator account:** revoke sessions and tokens in GitHub
  settings, remove access, and require re-authentication with 2FA.
- **Malicious deployment:** roll back using [rollback.md](rollback.md) and, if needed,
  temporarily disable the Pages project.
- **Compromised workflow:** disable Actions, revert the workflow change, and rotate every
  secret the workflow could read.

## 2. Assess

- Which secrets, tokens, or data were exposed?
- Which commit, workflow run, or deployment is affected?
- Is the exposure still active?
- Are customers or production data affected?

Record the timeline in UTC.

## 3. Eradicate

- Remove the cause, not only the symptom.
- Rotate every credential that may have been exposed.
- Patch the workflow or dependency and add a regression check.
- Re-run `CI Success` and `Security Success` on `main`.

## 4. Recover

- Redeploy the known-good artifact.
- Verify the production URL and security headers.
- Confirm no unexpected deployments or repository changes remain.

## 5. Review

Complete a post-incident review within two business days:

- Root cause.
- Detection and response timeline.
- Customer and business impact.
- Preventive actions with owners and due dates.
- Documentation and check updates.

## Reporting

Report suspected vulnerabilities privately per [SECURITY.md](../../SECURITY.md). Do not
discuss active incidents in public issues or social media.

## Contacts

| Role               | Contact                     |
| ------------------ | --------------------------- |
| Security responder | `datom.solutions@gmail.com` |
| Repository owner   | `@Datom-Solutions`          |
| Maintainer         | `@CRACK-X`                  |
