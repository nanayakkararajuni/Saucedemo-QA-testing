


import { test, expect } from '@playwright/test';

test.beforeEach(async ({ page }) => {

    await page.goto('https://www.saucedemo.com/');

    await page.getByPlaceholder('Username').fill('standard_user');
    await page.getByPlaceholder('Password').fill('secret_sauce');
    await page.getByRole('button', { name: 'Login' }).click();

    // Verify product prices are available
    await expect(page.locator('.inventory_item_price').first())
        .toBeVisible();

});

test('TC-PROD-001: Verify products are displayed after successful login', async ({ page }) => {

    // Verify navigation to Products page
    await expect(page).toHaveURL(/inventory.html$/);

    // Verify product listing is visible
    await expect(page.locator('.inventory_list')).toBeVisible();

    // Locate all products
    const products = page.locator('.inventory_item');

    // Verify products are available
    const productCount = await products.count();
    expect(productCount).toBeGreaterThan(0);

    // Verify each product's details
    for (let i = 0; i < productCount; i++) {

        const product = products.nth(i);

        await expect(product.locator('.inventory_item_name')).toBeVisible();

        await expect(product.locator('.inventory_item_desc')).toBeVisible();

        await expect(product.locator('.inventory_item_price')).toBeVisible();

        await expect(product.locator('img')).toBeVisible();

        await expect(product.getByRole('button', { name: 'Add to cart' })).toBeVisible();

    }

});




test('TC-PROD-002: Verify product sorting by price (Low to High)', async ({ page }) => {

    // Get product names and prices before sorting
    const originalNames = await page
        .locator('.inventory_item_name')
        .allTextContents();

    const originalPriceTexts = await page
        .locator('.inventory_item_price')
        .allTextContents();

    const originalPrices = originalPriceTexts.map(price =>
        Number(price.replace('$', ''))
    );

    expect(originalPrices.length).toBeGreaterThan(0);

    // Select Price (low to high)
    await page.locator('.product_sort_container')
        .selectOption('lohi');

    // Get product prices after sorting
    const priceTexts = await page
        .locator('.inventory_item_price')
        .allTextContents();

    const actualPrices = priceTexts.map(price =>
        Number(price.replace('$', ''))
    );

    // Create the expected sorted array
    const expectedPrices = [...originalPrices]
        .sort((a, b) => a - b);

    // Verify ascending price order
    expect(actualPrices).toEqual(expectedPrices);

    // Verify no products are missing or duplicated
    const actualNames = await page
        .locator('.inventory_item_name')
        .allTextContents();

    expect(actualNames.sort()).toEqual(originalNames.sort());

    

});




test('TC-PROD-003: Verify product sorting by price (High to Low)', async ({ page }) => {

    // Get product names and prices before sorting
    const originalNames = await page
        .locator('.inventory_item_name')
        .allTextContents();

    const originalPriceTexts = await page
        .locator('.inventory_item_price')
        .allTextContents();

    // Convert price strings into numbers
    const originalPrices = originalPriceTexts.map(price =>
        Number(price.replace('$', ''))
    );

    // Verify products are available
    expect(originalPrices.length).toBeGreaterThan(0);

    // Locate the sorting dropdown
    const dropdown = page.locator('.product_sort_container');

    // Select Price (high to low)
    await dropdown.selectOption('hilo');

    // Verify the selected dropdown option
    await expect(dropdown).toHaveValue('hilo');

    // Get product prices after sorting
    const priceTexts = await page
        .locator('.inventory_item_price')
        .allTextContents();

    // Convert actual price strings into numbers
    const actualPrices = priceTexts.map(price =>
        Number(price.replace('$', ''))
    );

    // Create the expected sorted array (descending order)
    const expectedPrices = [...originalPrices]
        .sort((a, b) => b - a);

    // Verify descending price order
    expect(actualPrices).toEqual(expectedPrices);

    // Get product names after sorting
    const actualNames = await page
        .locator('.inventory_item_name')
        .allTextContents();

    // Verify no products are missing or duplicated
    expect(actualNames.sort()).toEqual(originalNames.sort());

});




test('TC-PROD-004: Verify product details open correctly', async ({ page }) => {

    // Locate Sauce Labs Backpack
    const product = page.locator('.inventory_item')
        .filter({ hasText: 'Sauce Labs Backpack' });

    await expect(product).toHaveCount(1);
    await expect(product).toBeVisible();

    // Store original product name
    const originalName = await product
        .locator('.inventory_item_name')
        .textContent();

    // Store original product description
    const originalDescription = await product
        .locator('.inventory_item_desc')
        .textContent();

    // Store original product price
    const originalPrice = await product
        .locator('.inventory_item_price')
        .textContent();

    // Store original product image source
    const originalImage = await product
        .locator('img')
        .getAttribute('src');

    // Click the product name
    await product.locator('.inventory_item_name').click();

    // Verify navigation to product details page
    await expect(page).toHaveURL(/inventory-item\.html/);

    // Verify product name
    await expect(page.locator('.inventory_details_name'))
        .toHaveText(originalName);

    // Verify product description
    await expect(page.locator('.inventory_details_desc'))
        .toHaveText(originalDescription);

    // Verify product price
    await expect(page.locator('.inventory_details_price'))
        .toHaveText(originalPrice);

    // Verify product image
    const detailsImage = page.locator('.inventory_details_img');

    await expect(detailsImage).toBeVisible();

    await expect(detailsImage)
        .toHaveAttribute('src', originalImage);

});
