const { test, expect } = require('@playwright/test');

for (const path of ['/', '/tags/', '/about/', '/posts/2020/07/Kotlin/']) {
  test(`visual ${path}`, async ({ page }) => {
    await page.goto(path);
    await expect(page).toHaveScreenshot({ fullPage: true });
  });
}