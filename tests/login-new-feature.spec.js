// spec: specs/plan.md
// seed: tests/seed.spec.ts

const { test, expect } = require('@playwright/test');

test.describe('Facebook login', () => {
  test('Launch Facebook and verify login page', async ({ page }) => {
    // Launch Facebook and verify the page loads
    await page.goto('https://www.facebook.com/');

    // Verify the Facebook login heading is visible
    await expect(page.getByRole('heading', { name: 'Log in to Facebook' })).toBeVisible();
  });
});
