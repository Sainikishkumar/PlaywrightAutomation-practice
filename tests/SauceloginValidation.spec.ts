    import {test,expect} from '@playwright/test';

    test('Login validation and cart removal', async ({ page }) => {

    await page.goto('https://www.saucedemo.com');

    // 1. Invalid login
    await page.getByPlaceholder('Username').fill('invalid_user');
    await page.getByPlaceholder('Password').fill('wrong_password');
    await page.getByRole('button', { name: 'Login' }).click();

    await expect(page.locator('[data-test="error"]')).toBeVisible();

    // 2. Valid login
    await page.getByPlaceholder('Username').fill('standard_user');
    await page.getByPlaceholder('Password').fill('secret_sauce');
    await page.getByRole('button', { name: 'Login' }).click();

    await expect(page.locator('.title')).toHaveText('Products');

    // 3. Sort products by price (low to high)
    await page.locator('[data-test="product-sort-container"]')
        .selectOption('lohi');

    // 4. Verify ascending prices
    const prices = await page.locator('.inventory_item_price').allTextContents();

    const numericPrices = prices.map(price =>
        Number(price.replace('$', ''))
    );

    expect(numericPrices).toEqual([...numericPrices].sort((a, b) => a - b));

    // 5. Add two products
    await page.locator('[data-test="add-to-cart-sauce-labs-onesie"]').click();
    await page.locator('[data-test="add-to-cart-sauce-labs-bike-light"]').click();

    await expect(page.locator('.shopping_cart_badge')).toHaveText('2');

    // 6. Open cart
    await page.locator('.shopping_cart_link').click();

    await expect(page.locator('.cart_item')).toHaveCount(2);

    // 7. Remove one product
    await page.locator('[data-test="remove-sauce-labs-onesie"]').click();

    await expect(page.locator('.cart_item')).toHaveCount(1);
    await expect(page.locator('.shopping_cart_badge')).toHaveText('1');

    // 8. Continue shopping
    await page.locator('[data-test="continue-shopping"]').click();

    await expect(page.locator('.title')).toHaveText('Products');
});