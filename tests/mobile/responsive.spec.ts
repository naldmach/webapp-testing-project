import { test, expect, devices } from "@playwright/test";

test.describe("Mobile Responsive Tests", () => {
  test("should work on iPhone 12", async ({ browser }) => {
    const context = await browser.newContext({
      ...devices["iPhone 12"],
    });
    const page = await context.newPage();

    await page.goto("/");
    await page.waitForLoadState("networkidle");

    // Check if mobile navigation is working
    const viewport = page.viewportSize();
    expect(viewport?.width).toBe(390);
    expect(viewport?.height).toBe(844);

    // Test mobile-specific elements
    await expect(page).toHaveScreenshot("iphone-12-homepage.png");

    await context.close();
  });

  test("should work on iPad", async ({ browser }) => {
    const context = await browser.newContext({
      ...devices["iPad Pro"],
    });
    const page = await context.newPage();

    await page.goto("/");
    await page.waitForLoadState("networkidle");

    // Check tablet viewport
    const viewport = page.viewportSize();
    expect(viewport?.width).toBe(1024);
    expect(viewport?.height).toBe(1366);

    await expect(page).toHaveScreenshot("ipad-homepage.png");

    await context.close();
  });

  test("should handle touch interactions", async ({ browser }) => {
    const context = await browser.newContext({
      ...devices["iPhone 12"],
      hasTouch: true,
    });
    const page = await context.newPage();

    await page.goto("/");

    // Test touch interactions
    const firstLink = page.locator("a").first();
    if (await firstLink.isVisible()) {
      // Tap instead of click for mobile
      await firstLink.tap();
      await page.waitForTimeout(1000);
    }

    await context.close();
  });

  test("should test different orientations", async ({ browser }) => {
    const context = await browser.newContext({
      ...devices["iPhone 12"],
    });
    const page = await context.newPage();

    await page.goto("/");
    await page.waitForLoadState("networkidle");

    // Portrait mode screenshot
    await expect(page).toHaveScreenshot("mobile-portrait.png");

    // Switch to landscape
    await page.setViewportSize({ width: 844, height: 390 });
    await page.waitForTimeout(500);

    // Landscape mode screenshot
    await expect(page).toHaveScreenshot("mobile-landscape.png");

    await context.close();
  });

  test("should test Android device", async ({ browser }) => {
    const context = await browser.newContext({
      ...devices["Pixel 5"],
    });
    const page = await context.newPage();

    await page.goto("/");
    await page.waitForLoadState("networkidle");

    // Check Android-specific rendering
    await expect(page).toHaveScreenshot("android-homepage.png");

    await context.close();
  });

  test("should handle mobile form interactions", async ({ browser }) => {
    const context = await browser.newContext({
      ...devices["iPhone 12"],
    });
    const page = await context.newPage();

    await page.goto("/");

    // Look for any input fields and test mobile keyboard
    const inputs = await page.locator("input").all();

    if (inputs.length > 0) {
      const firstInput = inputs[0];
      await firstInput.tap();
      await firstInput.fill("Test mobile input");

      // Take screenshot with mobile keyboard (if visible)
      await expect(page).toHaveScreenshot("mobile-form-input.png");
    }

    await context.close();
  });
});
