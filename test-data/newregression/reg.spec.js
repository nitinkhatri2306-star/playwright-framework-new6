import{test, expect} from '@playwright/test'

test('login functionality', async ({page})=>{
 await page.goto("https://www.youtube.com");
 expect(page).toHaveURL('/youtube/')
test('login functionality of new added test', async ({page})=>{
 await page.goto("https://www.youtube.com");
 expect(page).toHaveURL('/youtube/')
 expect(page).toHaveTitle('youtube')

})
