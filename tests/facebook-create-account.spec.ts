// spec: specs/plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '@playwright/test';

test.describe('Facebook account registration', () => {
  test('Create new account', async ({ page }) => {
    // Open Facebook
    await page.goto('https://www.facebook.com/');

    // Click Create new account
    await page.getByRole('link', { name: 'Create new account' }).click();

    // Fill first name
    await page.getByRole('textbox', { name: 'First name' }).fill('Alexx');

    // Fill surname
    await page.getByRole('textbox', { name: 'Surname' }).fill('Testerr');

    // Select birth day 12
    await page.getByRole('combobox', { name: 'Select day' }).click();
    await page.getByRole('option', { name: '12', exact: true }).click();

    // Select birth month June
    await page.getByRole('combobox', { name: 'Select month' }).click();
    await page.getByRole('option', { name: 'June', exact: true }).click();

    // Select birth year 1996
    await page.getByRole('combobox', { name: 'Select year' }).click();
    await page.getByRole('option', { name: '1996', exact: true }).click();

    // Select gender Male
    await page.getByRole('combobox', { name: 'Gender' }).click();
    await page.getByRole('option', { name: 'Male', exact: true }).click();

    // Fill email
    await page.locator('[aria-label="Mobile number or email address"]').fill('alex.tester178265@gmail.com');

    // Fill password
    await page.locator('[aria-label="Password"]').fill('TestPass!7825');

    // Submit
    await page.getByRole('button', { name: 'Submit' }).click();

    // Verify the confirmation code screen is visible
    await expect(page.getByText('Enter the confirmation code')).toBeVisible();
    await page.waitForTimeout(2000);
  });
});
