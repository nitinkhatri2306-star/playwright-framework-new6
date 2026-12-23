const { test, expect } = require('../fixtures/testFixtures');
const homeData = require('../test-data/home');
const { assertPageLoaded, assertUrlContains } = require('../utils/assertions');
const { logger } = require('../utils/logger');

test.describe('Example Domain', () => {
  test('loads the home page and shows its description', async ({ homePage, page }) => {
    logger.info('Running home page description test');
    await homePage.open();

    await assertPageLoaded(page, homeData.expectedTitle);
    await expect(homePage.description).toContainText(homeData.expectedDescription);
  });

  test('opens the more information page', async ({ homePage, page }) => {
    logger.info('Running more information navigation test');
    await homePage.open();
    await homePage.openMoreInformation();

    await assertUrlContains(page, 'iana\\.org');
  });
});
