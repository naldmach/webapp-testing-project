import { test, expect } from "@playwright/test";

test.describe("Homepage Visual Tests", () => {
  test("should match homepage screenshot", async ({ page }) => {
    await page.goto("/");

    // Wait for page to load completely
    await page.waitForLoadState("networkidle");

    // Take a screenshot and compare with baseline
    await expect(page).toHaveScreenshot("homepage.png");
  });

  test("should have correct title and heading", async ({ page }) => {
    await page.goto("/");

    // Check page title
    await expect(page).toHaveTitle(/Playwright/);

    // Check main heading is visible
    const heading = page.locator("h1").first();
    await expect(heading).toBeVisible();

    // Visual comparison of the header section
    await expect(page.locator("header")).toHaveScreenshot("header-section.png");
  });

  test("should display navigation menu correctly", async ({ page }) => {
    await page.goto("/");

    // Check navigation elements
    const nav = page.locator("nav");
    await expect(nav).toBeVisible();

    // Take screenshot of navigation
    await expect(nav).toHaveScreenshot("navigation.png");
  });

  test("should handle responsive design", async ({ page }) => {
    // Test mobile viewport
    await page.setViewportSize({ width: 375, height: 667 });
    await page.goto("/");
    await page.waitForLoadState("networkidle");

    await expect(page).toHaveScreenshot("homepage-mobile.png");

    // Test tablet viewport
    await page.setViewportSize({ width: 768, height: 1024 });
    await page.reload();
    await page.waitForLoadState("networkidle");

    await expect(page).toHaveScreenshot("homepage-tablet.png");
  });
});
