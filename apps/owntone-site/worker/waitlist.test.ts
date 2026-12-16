/**
 * @jest-environment node
 */
import { handleWaitlist, normalizeEmail, type WaitlistEnv } from "./waitlist";
import worker from "./index";

const env: WaitlistEnv = {
  SUPABASE_URL: "https://example-ref.supabase.co",
  SUPABASE_SECRET_KEY: "sb_secret_test",
};

const post = (body: unknown, headers: Record<string, string> = {}) =>
  new Request("https://owntone.app/api/waitlist", {
    method: "POST",
    headers: { "Content-Type": "application/json", Origin: "https://owntone.app", ...headers },
    body: typeof body === "string" ? body : JSON.stringify(body),
  });

const supabaseOk = () => jest.fn().mockResolvedValue(new Response(null, { status: 201 }));

beforeEach(() => jest.spyOn(console, "error").mockImplementation(() => {}));
afterEach(() => jest.restoreAllMocks());

describe("normalizeEmail", () => {
  it("trims and lowercases", () => {
    expect(normalizeEmail("  Name@Example.COM ")).toBe("name@example.com");
  });
  it.each([undefined, 42, "", "jeri@", "a@b.c", `${"a".repeat(250)}@example.com`])("rejects %p", (value) => {
    expect(normalizeEmail(value)).toBeNull();
  });
});

describe("handleWaitlist", () => {
  it("inserts the normalized email into Supabase with the secret key", async () => {
    const fetchImpl = supabaseOk();
    const response = await handleWaitlist(post({ email: " Name@Example.com " }), env, fetchImpl);

    expect(response.status).toBe(201);
    expect(await response.json()).toEqual({ ok: true });
    const [url, init] = fetchImpl.mock.calls[0];
    expect(url).toBe("https://example-ref.supabase.co/rest/v1/waitlist?on_conflict=email");
    expect(init.method).toBe("POST");
    expect(init.headers).toEqual({
      apikey: "sb_secret_test",
      "Content-Type": "application/json",
      Prefer: "resolution=ignore-duplicates,return=minimal",
    });
    expect(JSON.parse(init.body)).toEqual({ email: "name@example.com", source: "owntone.app" });
  });

  it("also sends a legacy service_role JWT as a bearer token", async () => {
    const fetchImpl = supabaseOk();
    await handleWaitlist(post({ email: "name@example.com" }), { ...env, SUPABASE_SECRET_KEY: "eyJhbGciOi" }, fetchImpl);
    expect(fetchImpl.mock.calls[0][1].headers.Authorization).toBe("Bearer eyJhbGciOi");
  });

  it("rejects an invalid email without calling Supabase", async () => {
    const fetchImpl = supabaseOk();
    const response = await handleWaitlist(post({ email: "jeri@" }), env, fetchImpl);
    expect(response.status).toBe(400);
    expect(await response.json()).toEqual({ error: "invalid_email" });
    expect(fetchImpl).not.toHaveBeenCalled();
  });

  it.each([
    ["GET", () => new Request("https://owntone.app/api/waitlist"), 405],
    ["cross-site origin", () => post({ email: "name@example.com" }, { Origin: "https://evil.example" }), 403],
    ["non-JSON body", () => post("email=name@example.com", { "Content-Type": "application/x-www-form-urlencoded" }), 415],
    ["malformed JSON", () => post("{nope"), 400],
    ["oversized body", () => post({ email: "name@example.com", pad: "x".repeat(2000) }), 413],
  ])("refuses a %s request", async (_label, makeRequest, status) => {
    const fetchImpl = supabaseOk();
    const response = await handleWaitlist(makeRequest(), env, fetchImpl);
    expect(response.status).toBe(status);
    expect(fetchImpl).not.toHaveBeenCalled();
  });

  it("returns 429 when the rate limit is exceeded", async () => {
    const fetchImpl = supabaseOk();
    const limit = jest.fn().mockResolvedValue({ success: false });
    const response = await handleWaitlist(
      post({ email: "name@example.com" }, { "CF-Connecting-IP": "203.0.113.7" }),
      { ...env, WAITLIST_LIMITER: { limit } },
      fetchImpl,
    );
    expect(response.status).toBe(429);
    expect(limit).toHaveBeenCalledWith({ key: "203.0.113.7" });
    expect(fetchImpl).not.toHaveBeenCalled();
  });

  it("reports 502 without leaking details when Supabase fails", async () => {
    const fetchImpl = jest.fn().mockResolvedValue(new Response('{"message":"boom"}', { status: 500 }));
    const response = await handleWaitlist(post({ email: "name@example.com" }), env, fetchImpl);
    expect(response.status).toBe(502);
    expect(await response.json()).toEqual({ error: "unavailable" });
  });

  it("reports 503 when the secret key is not configured", async () => {
    const fetchImpl = supabaseOk();
    const response = await handleWaitlist(post({ email: "name@example.com" }), { ...env, SUPABASE_SECRET_KEY: "" }, fetchImpl);
    expect(response.status).toBe(503);
    expect(fetchImpl).not.toHaveBeenCalled();
  });
});

describe("worker routing", () => {
  const assets = { fetch: jest.fn().mockResolvedValue(new Response("asset")) };
  const fullEnv = { ...env, ASSETS: assets } as never;

  it("returns JSON 404 for unknown API paths", async () => {
    const response = await worker.fetch(new Request("https://owntone.app/api/nope"), fullEnv);
    expect(response.status).toBe(404);
  });

  it("falls through to static assets for everything else", async () => {
    const response = await worker.fetch(new Request("https://owntone.app/privacy"), fullEnv);
    expect(await response.text()).toBe("asset");
  });
});
