import { test, expect } from '@playwright/test';

test('Login with invalid credentials', async ({ page }) => {

  await page.goto('https://www.saucedemo.com/');

  await page.fill('#user-name', 'wrong_user');
  await page.fill('#password', 'wrong_pass');

  await page.click('#login-button');

  await expect(page.locator('[data-test="error"]')).toBeVisible();
await page.pause();

});