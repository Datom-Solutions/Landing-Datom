# Cloudflare Pages Setup

The deployment workflow expects a Cloudflare account owned by Datom Solutions and two
repository secrets.

## 1. Create least-privilege credentials

In the Cloudflare dashboard for the **Datom Solutions** account:

1. Open **My Profile → API Tokens → Create Token**.
2. Start from a **Custom token**.
3. Permissions:
   - **Account → Cloudflare Pages → Edit**
4. Account resources: include the Datom Solutions account only.
5. Zone resources: none.
6. Set an expiry date and rotate before it expires.
7. Create the token and copy it once.

Copy the **Account ID** from the Workers & Pages overview or the dashboard URL.

## 2. Store the secrets

```bash
gh secret set CLOUDFLARE_API_TOKEN --repo Datom-Solutions/Landing-Datom
gh secret set CLOUDFLARE_ACCOUNT_ID --repo Datom-Solutions/Landing-Datom
```

Set both at repository scope. Preview deployments also need them; environment-only secrets
in `production` would leave previews without credentials.

Verify the names (values are never readable):

```bash
gh secret list --repo Datom-Solutions/Landing-Datom
```

## 3. Do not connect Git integration

Do not connect the repository in **Workers & Pages → Create → Pages → Connect to Git**.
Delivery is owned by `.github/workflows/deploy.yml` so that deployment happens only after
the full CI and security gates pass.

The first deploy creates the `landing-datom` Pages project automatically if it does not
exist. The production branch is `main`.

## 4. Verify

After the first application build lands on `main`:

```bash
gh run list --workflow deploy.yml --limit 5
gh run watch <run-id>
```

Expected result: a production URL at `https://landing-datom.pages.dev` and an isolated
`https://pr-<number>.landing-datom.pages.dev` for pull requests.

## Rotation

1. Create a replacement token with the same scope.
2. Update `CLOUDFLARE_API_TOKEN`.
3. Revoke the old token.
4. Re-run the latest deployment to confirm.

If a token is exposed, follow [incident-response.md](incident-response.md) immediately.
