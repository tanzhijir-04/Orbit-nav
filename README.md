# Orbit Nav

面向开发者与内容创作者的工作台式浏览器导航页。Orbit Nav 把精选工具、个人工作流、书签和灵感发现放在一个快速、克制的首页里。

> A workbench-first browser start page for developers and creators.

## Features

- Curated tools across Build, Design, AI, Publish, Data, and Read
- Fast search across names, descriptions, categories, and tags
- Local-first add, edit, hide, delete, and reorder controls
- JSON export/import for moving a personal configuration between browsers
- Reset-to-default recovery action
- Responsive layout with keyboard-visible focus states
- Static build compatible with Cloudflare Pages and Workers

## Development

```bash
npm install
npm run dev
```

Run checks before a commit:

```bash
npm test -- --run
npm run typecheck
npm run build
```

## Deployment

### Cloudflare Pages

Build the static site and deploy the `dist` directory:

```bash
npm run build
npx wrangler pages deploy dist --project-name orbit-nav
```

### Cloudflare Workers Static Assets

The repository includes `wrangler.toml` with `dist` configured as the static asset directory:

```bash
npm run build
npx wrangler deploy
```

The SPA fallback is enabled so client-side refreshes resolve to `index.html`.

## Data model

Curated defaults live in [`src/data/catalog.json`](src/data/catalog.json). User changes are stored in the browser under `orbit-nav:v1`; no account or server database is required in the MVP. Exported configuration contains only hidden IDs, custom tools, and ordering.

When the curated catalog changes, new defaults are appended without overwriting local edits. The reset action clears the local override layer and restores the shipped catalog.

## Rust / Worker roadmap

The current page intentionally stays TypeScript because the MVP is static and local-first. Rust is reserved for a future Cloudflare Worker API when the product adds CPU-heavy server work such as RSS aggregation, full-text indexing, deduplication, or recommendation ranking.

The planned boundary is:

```text
React/Vite static page  →  /api/*  →  Rust + workers-rs + Wasm Worker
```

That keeps first-paint and local interactions simple while leaving a focused place for Rust to improve compute-heavy edge endpoints.
