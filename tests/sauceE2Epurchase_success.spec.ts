import { test, expect } from '@playwright/test';

test('Login and complete a successful purchase', async ({ page }) => {

    // 1. Launch application
    await page.goto('https://www.saucedemo.com');

    // 2. Login
    await page.getByPlaceholder('Username').fill('standard_user');
    await page.getByPlaceholder('Password').fill('secret_sauce');
    await page.locator('[data-test="login-button"]').click();

    // 3. Verify Products page
    await expect(page.locator('.title')).toHaveText('Products');

    // 4. Add first product to cart
    await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();

    // 5. Verify cart count
    await expect(page.locator('.shopping_cart_badge')).toHaveText('1');

    // 6. Open cart
    await page.locator('.shopping_cart_link').click();

    // 7. Verify product in cart
    await expect(
    page.locator('.cart_item .inventory_item_name')
    ).toHaveText('Sauce Labs Backpack');

    // 8. Checkout
    await page.locator('[data-test="checkout"]').click();

    // 9. Enter customer details
    await page.locator('[data-test="firstName"]').fill('John');
    await page.locator('[data-test="lastName"]').fill('Tester');
    await page.locator('[data-test="postalCode"]').fill('500001');

    await page.locator('[data-test="continue"]').click();

    // 10. Verify order summary
    await expect(
    page.locator('.cart_item .inventory_item_name')
    ).toHaveText('Sauce Labs Backpack');

    await expect(page.locator('.summary_total_label')).toBeVisible();

    // 11. Finish purchase
    await page.locator('[data-test="finish"]').click();

    // 12. Verify confirmation
    await expect(page.locator('.complete-header'))
        .toHaveText('Thank you for your order!');
});