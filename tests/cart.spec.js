import { test, expect } from '@playwright/test';

test.beforeEach(async ({ page }) => {

    await page.goto('https://www.saucedemo.com/');

    await page.getByPlaceholder('Username')
        .fill('standard_user');

    await page.getByPlaceholder('Password')
        .fill('secret_sauce');

    await page.getByRole('button', { name: 'Login' })
        .click();

});

test('TC-CART-001: Verify adding a product to the cart', async ({ page }) => {

    // Locate the specific product
    const product = page.locator('.inventory_item')
        .filter({ hasText: 'Sauce Labs Backpack' });

    // Add the product to the cart
    await product.getByRole('button', {
        name: 'Add to cart'
    }).click();

    // Verify the Remove button appears
    await expect(product.getByRole('button', {
        name: 'Remove'
    })).toBeVisible();

    await expect(page.locator('.shopping_cart_badge'))
    .toHaveText('1');


        // Verify the shopping cart badge
    await expect(page.locator('.shopping_cart_badge'))
        .toHaveText('1');

    // Open the shopping cart
    await page.locator('.shopping_cart_link').click();

    // Verify navigation to cart page
    await expect(page).toHaveURL(/cart\.html$/);

    // Verify product count
    await expect(page.locator('.cart_item'))
        .toHaveCount(1);

    // Verify the correct product
    await expect(page.locator('.inventory_item_name'))
        .toHaveText('Sauce Labs Backpack');

});

test('TC-CART-002: Verify removing a product from the cart', async ({ page }) => {

    // Locate the product
    const product = page.locator('.inventory_item')
        .filter({ hasText: 'Sauce Labs Backpack' });

    // Add the product to the cart
    await product.getByRole('button', {
        name: 'Add to cart'
    }).click();

    // Open the shopping cart
await page.locator('.shopping_cart_link').click();

// Verify navigation to the cart page
await expect(page).toHaveURL(/cart\.html$/);

// Verify one product exists in the cart
await expect(page.locator('.cart_item'))
    .toHaveCount(1);

// Verify the correct product exists
await expect(page.locator('.cart_item .inventory_item_name'))
    .toHaveText('Sauce Labs Backpack');

// Remove the product
await page.getByRole('button', {
    name: 'Remove',
    exact: true
}).click();

    // Verify the cart is empty
    await expect(page.locator('.cart_item'))
        .toHaveCount(0);

    // Verify the cart badge disappears
    await expect(page.locator('.shopping_cart_badge'))
        .toBeHidden();

});



test('TC-CART-003: Verify adding two different products to the cart', async ({ page }) => {

    // Locate the first product
    const backpack = page.locator('.inventory_item')
        .filter({ hasText: 'Sauce Labs Backpack' });

    // Add the first product
    await backpack.getByRole('button', {
        name: 'Add to cart'
    }).click();

    // Verify the cart badge displays 1
    await expect(page.locator('.shopping_cart_badge'))
        .toHaveText('1');

    // Locate the second product
    const bikeLight = page.locator('.inventory_item')
        .filter({ hasText: 'Sauce Labs Bike Light' });

    // Add the second product
    await bikeLight.getByRole('button', {
        name: 'Add to cart'
    }).click();

    // Verify the cart badge displays 2
    await expect(page.locator('.shopping_cart_badge'))
        .toHaveText('2');

    // Open the shopping cart
    await page.locator('.shopping_cart_link').click();

    // Verify navigation
    await expect(page).toHaveURL(/cart\.html$/);

    // Verify two products are available
    await expect(page.locator('.cart_item'))
        .toHaveCount(2);

    // Collect actual product names
    const actualNames = await page
        .locator('.cart_item .inventory_item_name')
        .allTextContents();

    // Define expected product names
    const expectedNames = [
        'Sauce Labs Backpack',
        'Sauce Labs Bike Light'
    ];

    // Verify both products are correct
    expect(actualNames.sort()).toEqual(expectedNames.sort());

});
