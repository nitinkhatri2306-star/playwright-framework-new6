const { expect } = require('@playwright/test');

async function assertPageLoaded(page, titlePattern) {
  await expect(page).toHaveTitle(titlePattern);
  await expect(page.getByText(
    'This domain is for use in documentation examples',
    { exact: false }
  ).first()).toBeVisible();
}

async function assertUrlContains(page, text) {
  await expect(page).toHaveURL(new RegExp(text));
}

module.exports = { assertPageLoaded, assertUrlContains };
