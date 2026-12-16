/**
 * POST /api/waitlist: stores a launch-waitlist signup in Supabase (`public.waitlist`).
 *
 * The secret key only ever lives in this Worker (a Worker secret), never in the browser.
 * Responses never reveal whether an address was already on the list.
 */

export interface WaitlistEnv {
  /** e.g. https://<ref>.supabase.co (text binding in cloudflare.config.ts) */
  SUPABASE_URL: string;
  /** Supabase secret key (`sb_secret_…`) or legacy service_role JWT. Set with `cf workers secrets update`. */
  SUPABASE_SECRET_KEY: string;
  /** Workers Rate Limiting binding; optional so local tests can omit it. */
  WAITLIST_LIMITER?: RateLimit;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const MAX_BODY_BYTES = 1024;
const MAX_EMAIL_LENGTH = 254;

export function normalizeEmail(value: unknown): string | null {
  if (typeof value !== "string") return null;
  const email = value.trim().toLowerCase();
  if (email.length < 6 || email.length > MAX_EMAIL_LENGTH || !EMAIL_PATTERN.test(email)) return null;
  return email;
}

const json = (status: number, body: Record<string, unknown>, headers: HeadersInit = {}) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { "Content-Type": "application/json", "Cache-Control": "no-store", ...headers },
  });

export async function handleWaitlist(
  request: Request,
  env: WaitlistEnv,
  fetchImpl: typeof fetch = fetch,
): Promise<Response> {
  if (request.method !== "POST") {
    return json(405, { error: "method_not_allowed" }, { Allow: "POST" });
  }

  // Browsers always send Origin on cross-site POSTs; only accept our own pages.
  const origin = request.headers.get("Origin");
  if (origin && new URL(origin).host !== new URL(request.url).host) {
    return json(403, { error: "forbidden" });
  }

  if (!(request.headers.get("Content-Type") ?? "").includes("application/json")) {
    return json(415, { error: "unsupported_media_type" });
  }

  if (env.WAITLIST_LIMITER) {
    const key = request.headers.get("CF-Connecting-IP") ?? "unknown";
    const { success } = await env.WAITLIST_LIMITER.limit({ key });
    if (!success) return json(429, { error: "rate_limited" }, { "Retry-After": "60" });
  }

  const raw = await request.text();
  if (raw.length > MAX_BODY_BYTES) return json(413, { error: "payload_too_large" });

  let body: unknown;
  try {
    body = JSON.parse(raw);
  } catch {
    return json(400, { error: "invalid_json" });
  }

  const email = normalizeEmail((body as { email?: unknown } | null)?.email);
  if (!email) return json(400, { error: "invalid_email" });

  if (!env.SUPABASE_URL || !env.SUPABASE_SECRET_KEY) {
    console.error("waitlist: SUPABASE_URL or SUPABASE_SECRET_KEY is not configured");
    return json(503, { error: "unavailable" });
  }

  const headers: Record<string, string> = {
    apikey: env.SUPABASE_SECRET_KEY,
    "Content-Type": "application/json",
    // Duplicate emails are ignored, so re-joining succeeds without revealing membership.
    Prefer: "resolution=ignore-duplicates,return=minimal",
  };
  // Legacy service_role keys are JWTs and also go in Authorization; new sb_secret_ keys don't.
  if (env.SUPABASE_SECRET_KEY.startsWith("eyJ")) {
    headers.Authorization = `Bearer ${env.SUPABASE_SECRET_KEY}`;
  }

  const endpoint = new URL("/rest/v1/waitlist", env.SUPABASE_URL);
  endpoint.searchParams.set("on_conflict", "email");

  let upstream: Response;
  try {
    upstream = await fetchImpl(endpoint.toString(), {
      method: "POST",
      headers,
      body: JSON.stringify({ email, source: "owntone.app" }),
    });
  } catch (error) {
    console.error("waitlist: Supabase request failed", error);
    return json(502, { error: "unavailable" });
  }

  if (!upstream.ok) {
    console.error(`waitlist: Supabase responded ${upstream.status}`, await upstream.text());
    return json(502, { error: "unavailable" });
  }

  return json(201, { ok: true });
}
