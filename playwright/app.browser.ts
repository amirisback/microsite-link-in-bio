import { test, expect } from "@playwright/test";

test.describe("Kedai Kopi Senja Browser E2E", () => {
  test("homepage renders brand profile, promo code, menu link, and health endpoint", async ({
    page,
    request,
  }) => {
    const healthRes = await request.get("/api/health");
    expect(healthRes.ok()).toBe(true);
    const healthJson = await healthRes.json();
    expect(["ok", "degraded"]).toContain(healthJson.status);

    await page.goto("/");
    await expect(
      page.getByRole("heading", { level: 1, name: "Kedai Kopi Senja" })
    ).toBeVisible();
    await expect(page.getByText("SENJA20")).toBeVisible();
    await expect(page.locator('a[href="/menu"]').first()).toBeVisible();
  });

  test("404 fallback page renders cleanly for unknown routes", async ({
    page,
  }) => {
    const response = await page.goto("/route-does-not-exist-404");
    expect(response?.status()).toBe(404);
    await expect(page.locator("h1")).toBeVisible();
    await expect(page.locator('a[href="/"]')).toBeVisible();
  });

  test("menu page filters items by category tab", async ({ page }) => {
    await page.goto("/menu");
    await expect(page.locator("h1")).toBeVisible();
    await page.getByRole("tab", { name: "Camilan" }).click();
    await expect(page.getByText("Roti Bakar Gula Aren")).toBeVisible();
  });
});
