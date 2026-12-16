import { handleWaitlist, type WaitlistEnv } from "./waitlist";

interface Env extends WaitlistEnv {
  ASSETS: Fetcher;
}

/**
 * owntone.app Worker. Static assets (the SPA) are served directly by Cloudflare; only
 * paths listed in `assets.run_worker_first` (/api/*) reach this handler.
 */
export default {
  async fetch(request, env) {
    const { pathname } = new URL(request.url);
    if (pathname === "/api/waitlist") return handleWaitlist(request, env);
    if (pathname.startsWith("/api/")) {
      return Response.json({ error: "not_found" }, { status: 404 });
    }
    return env.ASSETS.fetch(request);
  },
} satisfies ExportedHandler<Env>;
