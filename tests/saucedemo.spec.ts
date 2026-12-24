import { test, expect } from '@playwright/test';

test.describe('SauceDemo E2E Flow', () => {
  test('should login, add item to cart, and verify cart count', async ({ page }) => {
    // 1. Open website
    await page.goto('https://www.saucedemo.com/');

    // 2. Login using strong locators
    await page.getByPlaceholder('Username').fill('standard_user');
    await page.getByPlaceholder('Password').fill('secret_sauce');
    await page.getByRole('button', { name: 'Login' }).click();

    // 3. Assert we landed on the inventory page
    await expect(page).toHaveURL(/.*inventory.html/);
    await expect(page.getByText('Products')).toBeVisible();

    // 4. Add backpack to cart
    await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();

    // 5. Verify cart badge shows "1"
    await expect(page.locator('[data-test="shopping-cart-badge"]')).toHaveText('1');
  });
});