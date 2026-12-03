import { screen } from "@testing-library/react";
import { renderWithRouter } from "@/test/renderWithRouter";

describe("home route", () => {
  it("renders the heading", async () => {
    await renderWithRouter("/");
    expect(await screen.findByRole("heading", { level: 1, name: "Owntone" })).toBeInTheDocument();
  });

  it("renders main navigation", async () => {
    await renderWithRouter("/");
    const nav = await screen.findByRole("navigation", { name: "Main" });
    expect(nav).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "About" })).toHaveAttribute("href", "/about");
  });
});

describe("about route", () => {
  it("renders the about page", async () => {
    await renderWithRouter("/about");
    expect(await screen.findByRole("heading", { level: 1, name: "About" })).toBeInTheDocument();
  });
});
