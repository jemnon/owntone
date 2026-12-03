# owntone

Turborepo monorepo using npm workspaces.

## Stack

- **TypeScript** with shared configs in `packages/typescript-config`
- **oxlint** for linting (`.oxlintrc.json` at the root)
- **React** + **Vite**
- **Panda CSS** design system, documented in **Storybook**
- **Jest** for unit tests (shared preset in `packages/jest-config`, using `@swc/jest` + jsdom + Testing Library)
- **Playwright** for e2e tests

## Layout

```
apps/
  owntone-site/        # owntone.app: Vite + React + TanStack Router, deployed to Cloudflare
packages/
  panda-preset/        # design tokens + recipes (source of truth, from the Owntone · Design System Figma)
  styled-system/       # generated Panda runtime (css, recipes, tokens) shared by every package
  ui/                  # React components + Storybook (foundations and components)
  typescript-config/   # base / react-app / node tsconfig presets
  jest-config/         # shared Jest preset for React apps
```

## Commands

Run from the repo root (Turborepo runs each task across all workspaces):

| Command                   | What it does                                         |
| ------------------------- | ---------------------------------------------------- |
| `npm run dev`             | Start dev servers                                    |
| `npm run storybook`       | Storybook for the design system on :6006             |
| `npm run build`           | Production builds (generates the styled-system first)|
| `npm run build-storybook` | Static Storybook in `packages/ui/storybook-static`   |
| `npm run lint`            | oxlint                                               |
| `npm run typecheck`       | `tsc -b`                                             |
| `npm test`                | Jest unit tests                                      |
| `npm run test:e2e`        | Playwright e2e tests (builds first)                  |
| `npm run deploy`          | Build, verify, and deploy to Cloudflare              |

Target one workspace with `--filter`, e.g. `npx turbo run dev --filter=owntone-site`.

First-time Playwright setup: `npx playwright install chromium`.

## Design system

Tokens live in `packages/panda-preset/src/tokens.ts` as plain data: primitives, semantic colors with
light/dark values, type scale, spacing, radius, elevation. The Panda preset and the Storybook foundation
pages both read this file, so the docs can't drift from the code.

- `@owntone/styled-system` is generated with `panda codegen` (gitignored). Turbo builds it before
  anything that needs it; run `npm run build -w @owntone/styled-system` by hand after editing tokens
  if you aren't going through turbo.
- Apps import styles from `@owntone/styled-system/css` and components from `@owntone/ui`. Each app's
  `panda.config.ts` uses the preset, sets `importMap: "@owntone/styled-system"`, and includes
  `packages/ui/src` so component styles are extracted into the app's CSS.
- Use semantic tokens (`bg.canvas`, `text.secondary`, `accent.default`) rather than primitives. Set
  `data-theme="dark"` or `data-theme="light"` on any element to switch a subtree's appearance.
- Panda is pinned to 1.x and Storybook to 10.x because Panda 2 and Storybook 11 need Node 22.12+,
  and this repo runs on Node 20.19.

## owntone-site and Cloudflare

`apps/owntone-site` is a single-page app served by Cloudflare Workers static assets
(`apps/owntone-site/wrangler.jsonc`). Unknown paths fall back to `index.html` so
TanStack Router can resolve client-side routes. The `routes` entries attach the Worker
to the `owntone.app` and `www.owntone.app` custom domains. Those domains must be zones in
the same Cloudflare account.

Pages: `/` (pre-launch + waitlist), `/privacy`, `/health-privacy`.

Routes are file-based: add a file under `apps/owntone-site/src/routes/` and the router
plugin regenerates `src/routeTree.gen.ts` (committed, so typecheck works without a build).

The waitlist form posts to `/api/waitlist`, which doesn't exist yet. Until an endpoint is added,
signups show the form's error message rather than being dropped silently. See
`apps/owntone-site/src/lib/waitlist.ts`.

Deploy:

```sh
npx wrangler login        # once
npm run deploy
```

Run e2e against production with `PLAYWRIGHT_BASE_URL=https://owntone.app npm run test:e2e`.
