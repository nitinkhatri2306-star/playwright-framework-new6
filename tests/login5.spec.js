import {test, expect} from '@playwright/test'

test('youtube home page', async ({page}) =>
{
 await page.goto("https://www.youtube.com");
 expect(page).toHaveURL(/youtube/) ;
 expect(page).toHaveTitle(/youtube/);
 expect(page).toHaveScreenshot('../ss/ss.png');
 
})