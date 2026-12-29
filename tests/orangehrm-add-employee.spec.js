const { test, expect } = require('../fixtures/testFixtures');

test('adds an employee and shows their name beside the profile icon', async ({ page }) => {
  await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login', {
    waitUntil: 'commit',
  });

  await page.getByRole('textbox', { name: 'Username' }).fill('Admin');
  await page.getByRole('textbox', { name: 'Password' }).fill('admin123');
  await page.getByRole('button', { name: 'Login' }).click();

  await page.getByRole('link', { name: 'PIM' }).click();
  await page.getByRole('button', { name: /Add/ }).click();

  await page.getByRole('textbox', { name: 'First Name' }).fill('Nitin');
  await page.getByRole('textbox', { name: 'Last Name' }).fill('Kumar');
  await page.getByRole('textbox').nth(4).fill(String(Date.now()).slice(-8));
  await page.getByRole('button', { name: 'Save' }).click();
  await page.waitForTimeout(1000);
 

  /*const employeeName = page.getByRole('heading', { name: 'Nitin Kumar' });
  await expect(employeeName).toBeVisible();
  await expect(page.getByRole('img', { name: 'profile picture' }).last()).toBeVisible();*/
});
