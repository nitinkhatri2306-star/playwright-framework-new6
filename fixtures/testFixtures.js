const base = require('@playwright/test');
const { HomePage } = require('../pages/HomePage');
const { logger } = require('../utils/logger');

exports.test = base.test.extend({
  homePage: async ({ page }, use) => {
    logger.info('Creating HomePage');
    await use(new HomePage(page));
  },
});

exports.expect = base.expect;
