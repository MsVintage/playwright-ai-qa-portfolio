import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';

test.describe('SauceDemo E2E Flow', () => {
  test('should login, add item to cart, and verify cart count', async ({ page }) => {
    const loginPage = new LoginPage(page);

    // 1. Open website & Login using Page Object
    await loginPage.goto();
    await loginPage.login('standard_user', 'secret_sauce');
    await loginPage.assertLoginSuccess();

    // 2. Add backpack to cart
    await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();

    // 3. Verify cart badge shows "1"
    await expect(page.locator('[data-test="shopping-cart-badge"]')).toHaveText('1');
  });
});