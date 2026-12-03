import { joinWaitlist } from "@/lib/waitlist";

describe("joinWaitlist", () => {
  it("posts the email as JSON", async () => {
    const fetchImpl = jest.fn().mockResolvedValue({ ok: true, status: 200 });
    await joinWaitlist("name@example.com", fetchImpl);
    expect(fetchImpl).toHaveBeenCalledWith("/api/waitlist", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email: "name@example.com" }),
    });
  });

  it("throws when the server rejects the signup", async () => {
    const fetchImpl = jest.fn().mockResolvedValue({ ok: false, status: 500 });
    await expect(joinWaitlist("name@example.com", fetchImpl)).rejects.toThrow(/500/);
  });
});
