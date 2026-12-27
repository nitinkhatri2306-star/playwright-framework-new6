import {test, expect} from '@playwright/test'

test('youtube home page', async ({page}) =>
{
 await page.goto("https://www.youtube.com");
 expect(page).toHaveURL(/youtube/) ;
})