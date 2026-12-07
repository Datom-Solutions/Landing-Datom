# ADR 0005: Organize tests by layer

- **Status:** Accepted
- **Date:** 2026-12-07
- **Deciders:** Datom Solutions maintainers

## Context

The repository started with a single smoke test in `tests/`. As the application grows,
mixing fast unit checks, cross-module integration checks, and slow browser journeys in one
flat directory makes CI slower and hides which layer failed.

## Decision

- Split tests into `tests/unit/`, `tests/integration/`, and `tests/e2e/`.
- Use the built-in `node:test` runner and `node:assert/strict` for unit and integration
  tests; no additional framework is required.
- `npm test` runs unit and integration tests only. End-to-end tests get a dedicated
  `test:e2e` script and CI job when browser tooling is selected.
- Name files `<subject>.test.js` and keep them deterministic, offline, and watch-free in
  CI.

## Consequences

- Every test has an obvious home, and the default suite stays fast.
- Integration and end-to-end suites can grow independently without slowing unit feedback.
- Adding end-to-end tests later requires one new script and one new CI job, not a
  reorganization.
