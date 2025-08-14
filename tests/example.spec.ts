import { test, expect } from "@playwright/test";

test.describe("Getting Started Example", () => {
  test("has title", async ({ page }) => {
    await page.goto("/");

    // Expect a title "to contain" a substring.
    await expect(page).toHaveTitle(/Playwright/);
  });

  test("get started link", async ({ page }) => {
    await page.goto("/");

    // Click the get started link.
    await page.getByRole("link", { name: "Get started" }).click();

    // Expects page to have a heading with the name of Installation or similar.
    await expect(
      page.getByRole("heading", { name: "Installation" })
    ).toBeVisible();
  });

  test("search functionality", async ({ page }) => {
    await page.goto("/");

    // Look for search input
    const searchButton = page.getByRole("button", { name: "Search" });
    if (await searchButton.isVisible()) {
      await searchButton.click();

      const searchInput = page.getByPlaceholder("Search docs");
      await searchInput.fill("test");
      await searchInput.press("Enter");

      // Wait for search results
      await page.waitForTimeout(2000);

      // Take screenshot of search results
      await expect(page).toHaveScreenshot("search-results.png");
    }
  });
});
