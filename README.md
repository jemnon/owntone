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
| `npm run dev`             | Start dev servers (`cf dev` for owntone-site)        |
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
- Panda is pinned to 1.x and Storybook to 10.x, chosen while the repo was on Node 20. Now that it
  runs on Node 22 they can be upgraded.

## owntone-site and Cloudflare

`apps/owntone-site` is deployed to Cloudflare Workers with the [`cf` CLI](https://developers.cloudflare.com/cf/).
Its configuration is `apps/owntone-site/cloudflare.config.ts`:

- The Vite build is served as static assets. Unknown paths fall back to `index.html`
  (`notFoundHandling: "single-page-application"`) so TanStack Router can resolve client-side routes.
- Only `/api/*` runs the Worker (`worker/index.ts`); everything else is served straight from assets.
- `domains` attaches the Worker to `owntone.app` and `www.owntone.app` on deploy. Those domains
  must be zones in the same Cloudflare account and must not have conflicting DNS records.
- The Cloudflare Vite plugin (`vite.config.ts`) reads this file, so `cf dev` and `vite preview` run
  the Worker in the Workers runtime, and `cf build` writes Build Output to `.cloudflare/output`.

`cf migrate` can't convert TanStack Router projects yet, so this config was written by hand.

Pages: `/` (pre-launch + waitlist), `/privacy`, `/health-privacy`.

Routes are file-based: add a file under `apps/owntone-site/src/routes/` and the router
plugin regenerates `src/routeTree.gen.ts` (committed, so typecheck works without a build).

### Waitlist

The waitlist form posts to `/api/waitlist`, handled by the site's Worker
(`apps/owntone-site/worker/waitlist.ts`). The Worker validates and lowercases the email,
limits each IP to 5 signups a minute, and inserts it into the Supabase `public.waitlist` table.
The response is the same whether or not the address was already on the list.

- **Table:** `supabase/migrations/*_create_waitlist.sql`. RLS is on with no policies, and
  `anon`/`authenticated` have no grants, so only the secret key can read or write it.
  Apply new migrations with `supabase db push --remote`.
- **Secret key:** never committed and never sent to the browser. It's uploaded with the first
  deploy (see below) and kept by every later deploy. To change it, use the dashboard
  (Workers → owntone-site → Settings → Variables and Secrets, type *Secret*) or
  `cf workers secrets update SUPABASE_SECRET_KEY --worker owntone-site`.
- **Local development:** copy `.dev.vars.example` to `.dev.vars` and run `npm run dev -w owntone-site`
  (`cf dev`). `SUPABASE_URL` comes from `cloudflare.config.ts`, so local signups go to the real
  Supabase project.
- **Reading the list:** Supabase dashboard → Table Editor → `waitlist`, or export it as CSV
  when you're ready to send the launch email.

### Deploy

```sh
npx cf auth login         # once (cf doesn't reuse a Wrangler login)
npm run deploy            # builds, lints, typechecks and tests, then `cf deploy --prebuilt`
```

**First deploy of a new Worker.** `SUPABASE_SECRET_KEY` is a required secret, and a secret can't be
set on a Worker that doesn't exist yet, so the first `npm run deploy` stops with "required secrets
have not been set". Upload the key with that deploy instead. In your own terminal (it prompts for
the key without echoing it or saving it to shell history):

```sh
npm run deploy            # builds; the upload step fails on a brand-new Worker
cd apps/owntone-site
read -rs "KEY?Paste SUPABASE_SECRET_KEY: " && echo   # zsh; in bash: read -rsp "Paste ...: " KEY
f=$(mktemp) && printf '{"SUPABASE_SECRET_KEY":"%s"}\n' "$KEY" > "$f" && unset KEY
npx cf deploy --prebuilt --secrets-file "$f"; rm -f "$f"
```

The file is JSON because `cf` expands `$` in `.env`-format secrets files. After this, plain
`npm run deploy` works and keeps the secret.

Run e2e against production with `PLAYWRIGHT_BASE_URL=https://owntone.app npm run test:e2e`.
