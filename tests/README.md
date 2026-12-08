# Test suites

Tests are grouped by the layer they exercise so the suite stays fast and easy to reason
about. The default `npm test` command runs the unit and integration layers; end-to-end
tests are opt-in because they need a browser.

| Directory            | What belongs here                                             | Runner        |
| -------------------- | ------------------------------------------------------------- | ------------- |
| `tests/unit/`        | Pure functions, data modules, and small isolated components.  | `node --test` |
| `tests/integration/` | Several modules working together, filesystem or build checks. | `node --test` |
| `tests/e2e/`         | Browser-level journeys against a running build.               | Not wired yet |

## Conventions

- Name files `<subject>.test.js`.
- Use the built-in `node:test` runner and `node:assert/strict` for unit and integration
  tests; no extra test framework is required.
- Tests must be deterministic, offline, and safe to run in parallel.
- Never use watch mode in CI.
- Add a test in the same pull request as the behavior it covers.

## Commands

```bash
npm test              # unit + integration (CI)
npm run test:unit     # unit only
npm run test:integration
npm run test:watch    # local feedback loop
```

End-to-end tests will be added with their own script and CI job once the browser tooling
is selected; see [ADR 0005](../docs/adr/0005-test-strategy.md).
