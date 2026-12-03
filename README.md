# owntone

Turborepo monorepo using npm workspaces.

## Stack

- **TypeScript** with shared configs in `packages/typescript-config`
- **oxlint** for linting (`.oxlintrc.json` at the root)
- **React** + **Vite**
- **Jest** for unit tests (shared preset in `packages/jest-config`, using `@swc/jest` + jsdom + Testing Library)
- **Playwright** for e2e tests

## Layout

```
apps/
  owntone-site/        # owntone.app: Vite + React + TanStack Router, deployed to Cloudflare
packages/
  typescript-config/   # base / react-app / node tsconfig presets
  jest-config/         # shared Jest preset for React apps
```

## Commands

Run from the repo root (Turborepo runs each task across all workspaces):

| Command            | What it does                                   |
| ------------------ | ---------------------------------------------- |
| `npm run dev`      | Start dev servers                              |
| `npm run build`    | Production builds                              |
| `npm run lint`     | oxlint                                         |
| `npm run typecheck`| `tsc -b`                                       |
| `npm test`         | Jest unit tests                                |
| `npm run test:e2e` | Playwright e2e tests (builds first)            |
| `npm run deploy`   | Build, verify, and deploy to Cloudflare        |

Target one app with `--filter`, e.g. `npx turbo run dev --filter=owntone-site`.

First-time Playwright setup: `npx playwright install chromium`.

## owntone-site and Cloudflare

`apps/owntone-site` is a single-page app served by Cloudflare Workers static assets
(`apps/owntone-site/wrangler.jsonc`). Unknown paths fall back to `index.html` so
TanStack Router can resolve client-side routes. The `routes` entries attach the Worker
to the `owntone.app` and `www.owntone.app` custom domains. Those domains must be zones in
the same Cloudflare account.

Routes are file-based: add a file under `apps/owntone-site/src/routes/` and the router
plugin regenerates `src/routeTree.gen.ts` (committed, so typecheck works without a build).

Deploy:

```sh
npx wrangler login        # once
npm run deploy
```

Run e2e against production with `PLAYWRIGHT_BASE_URL=https://owntone.app npm run test:e2e`.
