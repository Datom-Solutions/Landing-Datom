# Rollback Runbook

Prefer reverting the change in Git so the repository and production stay consistent.

## Roll back a bad change

1. Open the pull request that introduced the change on GitHub.
2. Choose **Revert**. GitHub creates a revert pull request.
3. Review it, let `CI Success` and `Security Success` pass, and merge.
4. The deploy workflow publishes the reverted state.

Or from the command line:

```bash
git switch main
git pull --ff-only
git revert <merge-commit-sha>
git push origin HEAD:refs/heads/fix/rollback-<short-description>
gh pr create --fill --base main
```

## Redeploy a known-good build

Use a successful CI run from before the regression:

```bash
gh run list --workflow ci.yml --branch main --status success --limit 20
gh workflow run deploy.yml --ref main -f run_id=<known-good-ci-run-id>
```

This deploys the exact artifact that CI built for that commit.

## Emergency Cloudflare rollback

If the site is actively harmful and a Git revert would take too long:

1. In Cloudflare **Workers & Pages → landing-datom → Deployments**, roll back to the last
   known-good deployment.
2. Immediately open a revert pull request so the repository matches production.
3. Record the incident and complete a post-incident review within two business days.

## Release rollback

Release tags are immutable. Do not delete or move a tag. Publish a new patch release with
the fix and mark the affected release as superseded in the release notes.

## After rollback

- Confirm the production URL serves the expected commit.
- Confirm `CI Success` and `Security Success` are green on `main`.
- Add a regression test or a new check that would have caught the issue.
- Update the changelog if a release was affected.
