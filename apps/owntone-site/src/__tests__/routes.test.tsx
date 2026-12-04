import { screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { renderWithRouter } from "@/test/renderWithRouter";

describe("home (pre-launch)", () => {
  it("renders the hero and waitlist form", async () => {
    await renderWithRouter("/");
    expect(
      await screen.findByRole("heading", { level: 1, name: /hum your way to calm/i }),
    ).toBeInTheDocument();
    expect(screen.getByRole("textbox", { name: "Email address" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Join the waitlist" })).toBeInTheDocument();
  });

  it("links to the Owntone social profiles", async () => {
    await renderWithRouter("/");
    const social = await screen.findByRole("navigation", { name: "Social" });
    expect(within(social).getByRole("link", { name: "Instagram" })).toHaveAttribute(
      "href",
      "https://www.instagram.com/owntoneapp",
    );
    expect(within(social).getByRole("link", { name: "TikTok" })).toHaveAttribute(
      "href",
      "https://www.tiktok.com/@owntoneapp",
    );
  });

  it("links to the legal pages from the footer", async () => {
    await renderWithRouter("/");
    const legal = await screen.findByRole("navigation", { name: "Legal" });
    expect(within(legal).getByRole("link", { name: "Privacy Policy" })).toHaveAttribute("href", "/privacy");
    expect(
      within(legal).getByRole("link", { name: "Consumer Health Data Privacy Policy" }),
    ).toHaveAttribute("href", "/health-privacy");
    expect(within(legal).getByRole("link", { name: "Contact" })).toHaveAttribute(
      "href",
      "mailto:hum@owntone.app",
    );
  });

  it("shows the validation message for an incomplete email", async () => {
    const user = userEvent.setup();
    await renderWithRouter("/");
    await user.type(await screen.findByRole("textbox", { name: "Email address" }), "jeri@");
    await user.click(screen.getByRole("button", { name: "Join the waitlist" }));
    expect(screen.getByText("Enter a full email address, like name@example.com.")).toBeVisible();
    expect(screen.getByRole("textbox", { name: "Email address" })).toHaveAttribute("aria-invalid", "true");
  });
});

describe("privacy policy", () => {
  it("renders every section listed in the table of contents", async () => {
    await renderWithRouter("/privacy");
    expect(await screen.findByRole("heading", { level: 1, name: "Privacy Policy" })).toBeInTheDocument();
    const toc = screen.getByRole("navigation", { name: "On this page" });
    const links = within(toc).getAllByRole("link");
    expect(links).toHaveLength(12);
    for (const link of links) {
      const id = link.getAttribute("href")!.slice(1);
      expect(document.getElementById(id)).not.toBeNull();
    }
    expect(screen.getByRole("heading", { name: "The short version" })).toBeInTheDocument();
  });
});

describe("consumer health data privacy policy", () => {
  it("renders the data table and links back to the privacy policy", async () => {
    await renderWithRouter("/health-privacy");
    expect(
      await screen.findByRole("heading", { level: 1, name: "Consumer Health Data Privacy Policy" }),
    ).toBeInTheDocument();
    expect(screen.getByRole("rowheader", { name: "Voice and breath measurements" })).toBeInTheDocument();
    expect(screen.getAllByRole("link", { name: "Privacy Policy" })[0]).toHaveAttribute("href", "/privacy");
  });
});
