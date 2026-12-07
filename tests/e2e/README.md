# End-to-end tests

Reserved for browser-level journeys against a running build (navigation, forms, responsive
layout). No tooling is wired yet, so this directory intentionally stays out of `npm test`.

When the browser runner is selected, add a dedicated `test:e2e` script and a separate CI
job so the default unit and integration suite remains fast. Follow the conventions in the
[tests README](../README.md).
