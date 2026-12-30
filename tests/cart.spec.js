
import { test, expect } from '../fixtures/fixtures.js';
import loginData from '../test-data/login-data.json';

test.beforeEach(async ({ page, loginPage, productPage }) => {

    // Open website
    await loginPage.goto();

    // Login using external JSON data
    await loginPage.login(
        loginData.validLogin.username,
        loginData.validLogin.password
    );

    // Verify successful navigation
    await expect(page).toHaveURL(/inventory\.html$/);

    // Wait for products to become available
    await expect(productPage.productList).toBeVisible();

    await expect(productPage.productNames.first()).toBeVisible();

});

test('TC-CART-001: Verify adding a product to the cart', { tag: ['@smoke', '@regression'] }, async ({ page, productPage, cartPage }) => {
    // Add the product to the cart
    await productPage.addProductToCart('Sauce Labs Backpack');

    // Verify the Remove button appears
    await expect(
        productPage.getRemoveButton('Sauce Labs Backpack')
    ).toBeVisible();

    // Verify the shopping cart badge
    await expect(productPage.cartBadge).toHaveText('1');

    // Open the shopping cart
    await productPage.shoppingCart.click();

    // Verify navigation to cart page
    await expect(page).toHaveURL(/cart\.html$/);

    // Verify product count
    await expect(cartPage.cartItems).toHaveCount(1);

    // Verify the correct product
    await expect(cartPage.cartProductNames)
        .toHaveText('Sauce Labs Backpack');

});


test('TC-CART-002: Verify removing a product from the cart',{ tag: '@regression' }, async ({ page, productPage, cartPage }) => {

    // Add the product to the cart
    await productPage.addProductToCart('Sauce Labs Backpack');

    // Open the shopping cart
    await productPage.shoppingCart.click();

    // Verify navigation to the cart page
    await expect(page).toHaveURL(/cart\.html$/);

    // Verify one product exists in the cart
    await expect(cartPage.cartItems).toHaveCount(1);

    // Verify the correct product exists
    await expect(cartPage.cartProductNames)
        .toHaveText('Sauce Labs Backpack');

    // Remove the product
    await cartPage.removeButtons.click();

    // Verify the cart is empty
    await expect(cartPage.cartItems).toHaveCount(0);

    // Verify the cart badge disappears
    await expect(productPage.cartBadge).toBeHidden();

});


test('TC-CART-003: Verify adding two different products to the cart',{ tag: '@regression' }, async ({ page, productPage, cartPage }) => {

    // Add the first product
    await productPage.addProductToCart('Sauce Labs Backpack');

    // Verify the cart badge displays 1
    await expect(productPage.cartBadge).toHaveText('1');

    // Add the second product
    await productPage.addProductToCart('Sauce Labs Bike Light');

    // Verify the cart badge displays 2
    await expect(productPage.cartBadge).toHaveText('2');

    // Open the shopping cart
    await productPage.shoppingCart.click();

    // Verify navigation to the cart page
    await expect(page).toHaveURL(/cart\.html$/);

    // Verify two products are available
    await expect(cartPage.cartItems).toHaveCount(2);

    // Collect actual product names
    const actualNames = await cartPage.cartProductNames
        .allTextContents();

    // Define expected product names
    const expectedNames = [
        'Sauce Labs Backpack',
        'Sauce Labs Bike Light'
    ];

    // Verify both products are correct
    expect(actualNames.sort()).toEqual(expectedNames.sort());

});
