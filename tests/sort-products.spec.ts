import { test, expect } from '@playwright/test';

test('Sort products by price (low to high)', async ({ page }) => {

  // 1. Open site
  await page.goto('https://www.saucedemo.com/');

  // 2. Login
  await page.fill('#user-name', 'standard_user');
  await page.fill('#password', 'secret_sauce');
  await page.click('#login-button');

  // 3. Select sort dropdown
  await page.selectOption('.product_sort_container', 'lohi');

  await page.pause();

  // 4. Get all prices
  const prices = await page.locator('.inventory_item_price').allTextContents();

  // 5. Convert to numbers
  const priceNumbers = prices.map(p => parseFloat(p.replace('$', '')));

  // 6. Sort copy
  const sortedPrices = [...priceNumbers].sort((a, b) => a - b);

  // 7. Compare
  expect(priceNumbers).toEqual(sortedPrices);

});