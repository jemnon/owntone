/**
 * Sends a waitlist signup to the site's Worker (`worker/waitlist.ts`), which stores it in
 * Supabase. Any failure throws, so the form shows its error message instead of silently
 * dropping the signup.
 */
export async function joinWaitlist(email: string, fetchImpl: typeof fetch = fetch): Promise<void> {
  const response = await fetchImpl("/api/waitlist", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email }),
  });
  if (!response.ok) {
    throw new Error(`Waitlist signup failed with status ${response.status}`);
  }
}
