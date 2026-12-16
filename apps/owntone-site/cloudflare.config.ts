import { bindings, defineConfig } from "cf/config";

/**
 * owntone.app: the Vite SPA served as static assets, plus a Worker for /api/*.
 * Read by `cf dev`, `cf build`, `cf deploy` and the Cloudflare Vite plugin.
 */
export default defineConfig({
  worker: {
    name: "owntone-site",
    compatibilityDate: "2026-12-01",
    // A path (not a `cf-worker` import) keeps Workers types out of this Node-side file.
    entrypoint: "./worker/index.ts",
    assets: {
      // Unknown paths get index.html so TanStack Router can resolve client-side routes.
      notFoundHandling: "single-page-application",
      // Only API requests run the Worker; everything else is served straight from assets.
      runWorkerFirst: ["/api/*"],
    },
    env: {
      ASSETS: bindings.assets(),
      SUPABASE_URL: bindings.text("https://rmczqgfogvniuearmdju.supabase.co"),
      // Set the value with `cf workers secrets update` or the dashboard (see README);
      // locally it comes from .dev.vars.
      SUPABASE_SECRET_KEY: bindings.secret(),
      // 5 waitlist signups per minute per IP address.
      WAITLIST_LIMITER: bindings.rateLimit({ namespace: "1001", simple: { limit: 5, period: 60 } }),
    },
    observability: { enabled: true },
    domains: ["owntone.app", "www.owntone.app"],
  },
});
