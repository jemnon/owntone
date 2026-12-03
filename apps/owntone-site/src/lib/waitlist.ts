/**
 * Sends a waitlist signup.
 *
 * TODO: there is no backend for this yet. The privacy policy names the email provider as
 * [EMAIL PROVIDER]; once chosen, add a Worker route (or provider form endpoint) that accepts
 * this POST. Until then the request fails and the form shows its generic error message,
 * so no signup is silently dropped.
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
