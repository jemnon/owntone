import { expect, test } from "@playwright/test";

test.describe("pre-launch page", () => {
  test("renders the hero, waitlist and footer", async ({ page }) => {
    await page.goto("/");
    await expect(page).toHaveTitle(/Owntone/);
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(/Hum your way\s*to calm\./);
    await expect(page.getByRole("textbox", { name: "Email address" })).toBeVisible();
    await expect(page.getByRole("navigation", { name: "Legal" })).toBeVisible();
  });

  test("validates the email before submitting", async ({ page }) => {
    await page.goto("/");
    await page.getByRole("textbox", { name: "Email address" }).fill("jeri@");
    await page.getByRole("button", { name: "Join the waitlist" }).click();
    await expect(page.getByText("Enter a full email address, like name@example.com.")).toBeVisible();
  });

  test("shows the confirmation after a successful signup", async ({ page }) => {
    await page.route("**/api/waitlist", (route) => route.fulfill({ status: 200, body: "{}" }));
    await page.goto("/");
    await page.getByRole("textbox", { name: "Email address" }).fill("name@example.com");
    await page.getByRole("button", { name: "Join the waitlist" }).click();
    await expect(page.getByRole("status")).toContainText("You're on the list.");
  });

  test("navigates to the privacy policy", async ({ page }) => {
    await page.goto("/");
    await page.getByRole("link", { name: "Privacy Policy" }).first().click();
    await expect(page).toHaveURL(/\/privacy$/);
    await expect(page.getByRole("heading", { level: 1, name: "Privacy Policy" })).toBeVisible();
  });
});

test.describe("hum horizon", () => {
  for (const width of [1024, 1920]) {
    test(`is horizontally centered at ${width}px`, async ({ page }) => {
      await page.setViewportSize({ width, height: 900 });
      await page.goto("/");
      const images = page.locator('[aria-hidden="true"] img:visible');
      await expect(images).toHaveCount(2);
      for (const img of await images.all()) {
        const box = (await img.boundingBox())!;
        const right = width - (box.x + box.width);
        expect(Math.abs(box.x - right)).toBeLessThan(1);
      }
    });
  }
});

test.describe("legal pages", () => {
  test("privacy policy deep link and table of contents", async ({ page }) => {
    await page.goto("/privacy");
    await expect(page).toHaveTitle("Privacy Policy · Owntone");
    await page.getByRole("navigation", { name: "On this page" }).getByRole("link", { name: "7. Children" }).click();
    await expect(page).toHaveURL(/#children$/);
    await expect(page.getByRole("heading", { level: 2, name: "Children" })).toBeInViewport();
  });

  test("health privacy deep link", async ({ page }) => {
    await page.goto("/health-privacy");
    await expect(
      page.getByRole("heading", { level: 1, name: "Consumer Health Data Privacy Policy" }),
    ).toBeVisible();
  });

  test("header CTA returns to the waitlist", async ({ page }) => {
    await page.goto("/privacy");
    await page.getByRole("link", { name: "Join the waitlist" }).click();
    await expect(page).toHaveURL(/\/#waitlist$/);
    await expect(page.getByRole("textbox", { name: "Email address" })).toBeVisible();
  });
});

test.describe("mobile", () => {
  test.use({ viewport: { width: 390, height: 844 } });

  test("stacks the waitlist form and hides the table of contents", async ({ page }) => {
    await page.goto("/");
    const input = page.getByRole("textbox", { name: "Email address" });
    const submit = page.getByRole("button", { name: "Join the waitlist" });
    const inputBox = (await input.boundingBox())!;
    const submitBox = (await submit.boundingBox())!;
    expect(submitBox.y).toBeGreaterThan(inputBox.y + inputBox.height);

    await page.goto("/privacy");
    await expect(page.getByRole("navigation", { name: "On this page" })).toBeHidden();
  });
});
