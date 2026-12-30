
import { test, expect } from '../fixtures/fixtures.js';
import loginData from '../test-data/login-data.json';


// Common setup


test.beforeEach(async ({ page, loginPage, productPage }) => {

    await loginPage.goto();

    await loginPage.login(
        loginData.validLogin.username,
        loginData.validLogin.password
    );

    // Verify navigation to inventory
    await expect(page).toHaveURL(/inventory\.html$/);

    // Wait for product information to render
    await expect(productPage.productList).toBeVisible();

    await expect(productPage.productNames.first()).toBeVisible();

    await expect(productPage.productPrices.first()).toBeVisible();

});


// TC-PROD-001

test('TC-PROD-001: Verify products are displayed after successful login',  { tag: ['@smoke', '@regression'] },async ({ page, productPage }) => {

    // Verify navigation to Products page
    await expect(page).toHaveURL(/inventory\.html$/);

    // Verify product listing is visible
    await expect(productPage.productList).toBeVisible();

    // Locate all products
    const products = productPage.products;

    // Verify products are available
    const productCount = await products.count();

    expect(productCount).toBeGreaterThan(0);

    // Verify each product's details
    for (let i = 0; i < productCount; i++) {

        const product = products.nth(i);

        await expect(
            product.locator(productPage.productNames)
        ).toBeVisible();

        await expect(
            product.locator(productPage.productDescriptions)
        ).toBeVisible();

        await expect(
            product.locator(productPage.productPrices)
        ).toBeVisible();

        await expect(
            product.locator(productPage.image)
        ).toBeVisible();

        await expect(
            product.getByRole('button', { name: 'Add to cart' })
        ).toBeVisible();

    }

});


// TC-PROD-002

test('TC-PROD-002: Verify product sorting by price (Low to High)',  { tag: '@regression' },async ({ productPage }) => {

    // Get product names and prices before sorting
    const originalNames = await productPage.getProductNames();

    const originalPrices = await productPage.getProductPrices();

    expect(originalPrices.length).toBeGreaterThan(0);

    // Select Price (low to high)
    await productPage.sortProducts('lohi');

    // Verify selected option
    await expect(productPage.sortDropdown)
        .toHaveValue('lohi');

    // Create the expected sorted array
    const expectedPrices = [...originalPrices]
        .sort((a, b) => a - b);

    // Verify ascending price order
    await expect.poll(() => productPage.getProductPrices())
        .toEqual(expectedPrices);

    // Verify no products are missing or duplicated
    const actualNames = await productPage.getProductNames();

    expect(actualNames.sort()).toEqual(originalNames.sort());

});


// TC-PROD-003

test('TC-PROD-003: Verify product sorting by price (High to Low)',  { tag: '@regression' },async ({ productPage }) => {

    // Get product names and prices before sorting
    const originalNames = await productPage.getProductNames();

    const originalPrices = await productPage.getProductPrices();

    // Verify products are available
    expect(originalPrices.length).toBeGreaterThan(0);

    // Select Price (high to low)
    await productPage.sortProducts('hilo');

    // Verify selected dropdown option
    await expect(productPage.sortDropdown)
        .toHaveValue('hilo');

    // Create the expected descending price array
    const expectedPrices = [...originalPrices]
        .sort((a, b) => b - a);

    // Verify descending price order
    await expect.poll(() => productPage.getProductPrices())
        .toEqual(expectedPrices);

    // Get product names after sorting
    const actualNames = await productPage.getProductNames();

    // Verify no products are missing or duplicated
    expect(actualNames.sort()).toEqual(originalNames.sort());

});


// TC-PROD-004

test('TC-PROD-004: Verify product details open correctly',  { tag: '@regression' },async ({ page, productPage }) => {

    // Locate Sauce Labs Backpack
    const product = productPage.getProduct('Sauce Labs Backpack');

    await expect(product).toHaveCount(1);

    await expect(product).toBeVisible();

    // Store original product name
    const originalName = await product
        .locator(productPage.productNames)
        .textContent();

    // Store original product description
    const originalDescription = await product
        .locator(productPage.productDescriptions)
        .textContent();

    // Store original product price
    const originalPrice = await product
        .locator(productPage.productPrices)
        .textContent();

    // Store original product image source
    const originalImage = await product
        .locator(productPage.image)
        .getAttribute('src');

    // Click the product name
    await product.locator(productPage.productNames).click();

    // Verify navigation to product details page
    await expect(page).toHaveURL(/inventory-item\.html/);

    // Verify product name
    await expect(productPage.detailsName)
        .toHaveText(originalName);

    // Verify product description
    await expect(productPage.detailsDescription)
        .toHaveText(originalDescription);

    // Verify product price
    await expect(productPage.detailsPrice)
        .toHaveText(originalPrice);

    // Verify product image
    const detailsImage = productPage.detailsImage;

    await expect(detailsImage).toBeVisible();

    await expect(detailsImage)
        .toHaveAttribute('src', originalImage);

});
