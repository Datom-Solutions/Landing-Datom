# Architecture

Landing-Datom is a static single-page marketing site built with React 19 and Vite 8 and
deployed to Cloudflare Pages. There is no server runtime: content and assets are bundled at
build time or served as static files.

## Source layout

```text
src/
├── animations/     GSAP setup and shared animation helpers
├── components/
│   ├── layout/     Page chrome: navbar, footer, container, menu
│   ├── sections/   One component per marketing section
│   ├── ui/         Reusable presentational primitives
│   ├── reactbits/  Animated text and background effects
│   └── webgl/      WebGL scenes
├── context/        Theme and language providers
├── data/           Content: services, process, portfolio, team, translations
├── hooks/          Reusable React hooks
├── styles/         Global styles, design tokens, experience layer
├── App.jsx         Page composition
├── main.jsx        React entry point
└── index.css       Base styles
```

## Conventions

- `App.jsx` composes sections; it should not contain feature logic.
- Sections compose UI primitives. Sections must not import other sections.
- Cross-cutting state lives in `context/` and `hooks/`; content lives in `data/`.
- Co-locate a component's CSS next to the component.
- Files that must be served by URL (images, icons, `robots.txt`) live in `public/`.
- Keep imports relative; add a path alias only if the project adopts TypeScript.

## Tests

Tests are grouped by layer in `tests/unit`, `tests/integration`, and `tests/e2e`. The
default `npm test` runs unit and integration tests. See [tests/README.md](../tests/README.md)
and [ADR 0005](adr/0005-test-strategy.md).

## Build and delivery

`npm run build` produces `dist/`, which Cloudflare Pages serves. The output directory is
declared in `wrangler.toml`. CI auto-detects the application with `scripts/detect-app.sh`
and runs lint, tests, and build before any deployment. See
[deployment](runbooks/deployment.md).
