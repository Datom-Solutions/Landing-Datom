# Deployment Runbook

## Flow

```text
pull request -> CI Success + Security Success -> code owner approval -> squash merge
main -> CI builds artifact -> Deploy downloads the same artifact -> Cloudflare Pages
```

- CI builds once. CD never rebuilds and never executes pull request code with secrets.
- Production deploys from `main` through the protected `production` environment.
- Same-repository pull requests deploy an isolated `pr-<number>` preview.
- Fork pull requests are not deployed.
- Before the application exists, the plan job reports `Deployable: false` and deployment
  jobs are skipped.

## Trigger a production deploy

Merge a pull request to `main`. The `Deploy` workflow starts automatically when `CI`
completes successfully.

To redeploy a specific successful CI run:

```bash
gh run list --workflow ci.yml --branch main --status success --limit 10
gh workflow run deploy.yml --ref main -f run_id=<ci-run-id>
```

Manual deployment uses the protected `production` environment and still requires approval.

## Verify

```bash
gh run list --workflow deploy.yml --limit 5
gh run watch <deploy-run-id>
curl -fsS -o /dev/null -w '%{http_code}\n' https://landing-datom.pages.dev
```

Check the workflow summary for the deployed commit and URL.

## Preview deployments

Open or update a pull request from a branch in this repository. After CI succeeds, the
preview job deploys to `https://pr-<number>.landing-datom.pages.dev` and comments the URL on
the pull request.

## Required configuration

- `CLOUDFLARE_API_TOKEN`
- `CLOUDFLARE_ACCOUNT_ID`
- `wrangler.toml` `pages_build_output_dir` must match the framework's build output.
- Application `package.json` must provide `build`, `lint`, and `test` scripts.

## Failure handling

| Symptom                            | Action                                                       |
| ---------------------------------- | ------------------------------------------------------------ |
| `Build directory does not exist`   | Fix `pages_build_output_dir` or the build script.            |
| `CLOUDFLARE_API_TOKEN is required` | Add the repository secret.                                   |
| Cloudflare authentication error    | Verify token scope and expiry; rotate if needed.             |
| Artifact download fails            | Confirm the CI run succeeded and uploaded `build-output`.    |
| Production blocked on approval     | A second maintainer must approve the environment deployment. |

See [rollback.md](rollback.md) when a deployment is live but incorrect.
