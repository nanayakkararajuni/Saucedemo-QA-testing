
import { test, expect } from '@playwright/test';
import { LoginPage } from '../Pages/LoginPage.js';
import { ProductPage } from '../Pages/ProductPage.js';
import { CartPage } from '../Pages/CartPage.js';
import { CheckoutPage } from '../Pages/CheckOutPage.js';

let loginPage;
let productPage;
let cartPage;
let checkoutPage;


test.beforeEach(async ({ page }) => {

    // Initialize page objects
    loginPage = new LoginPage(page);
    productPage = new ProductPage(page);
    cartPage = new CartPage(page);
    checkoutPage = new CheckoutPage(page);

    // Open the website
    await loginPage.goto();

    // Login
    await loginPage.login('standard_user', 'secret_sauce');

    // Verify successful login
    await expect(page).toHaveURL(/inventory\.html$/);

    // Add Backpack to cart
    await productPage.addProductToCart('Sauce Labs Backpack');

    // Open shopping cart
    await productPage.shoppingCart.click();

    // Verify navigation to cart page
    await expect(page).toHaveURL(/cart\.html$/);

});


test('TC-CHK-001: Verify successful checkout with valid customer information', async ({ page }) => {

    // Open checkout page
    await cartPage.checkoutButton.click();

    // Verify checkout page opens
    await expect(page).toHaveURL(/checkout-step-one\.html$/);

    // Fill customer information
    await checkoutPage.fillCustomerInformation(
        'Raj', 'Silva', '10100'
    );

    // Verify entered information
    await expect(checkoutPage.firstNameInput)
        .toHaveValue('Raj');

    await expect(checkoutPage.lastNameInput)
        .toHaveValue('Silva');

    await expect(checkoutPage.postalCodeInput)
        .toHaveValue('10100');

    // Click Continue
    await checkoutPage.continueButton.click();

    // Verify checkout overview page
    await expect(page).toHaveURL(/checkout-step-two\.html$/);

    // Verify the correct product
    await expect(checkoutPage.productName)
        .toHaveText('Sauce Labs Backpack');

    // Verify product quantity
    await expect(checkoutPage.productQuantity)
        .toHaveText('1');

    // Extract price information
    const subtotal = await checkoutPage.getSubtotal();

    const tax = await checkoutPage.getTax();

    const actualTotal = await checkoutPage.getTotal();

    // Calculate expected total
    const expectedTotal = subtotal + tax;

    // Verify price calculation
    expect(actualTotal).toBeCloseTo(expectedTotal, 2);

    // Print results
    console.log('Subtotal:', subtotal);
    console.log('Tax:', tax);
    console.log('Expected total:', expectedTotal);
    console.log('Actual total:', actualTotal);

    // Click Finish
    await checkoutPage.finishButton.click();

    // Verify checkout completion page
    await expect(page).toHaveURL(/checkout-complete\.html$/);

    // Verify successful order confirmation
    await expect(checkoutPage.confirmationMessage)
        .toHaveText('Thank you for your order!');

    // Verify shopping cart is cleared
    await expect(productPage.cartBadge).toBeHidden();

});


test('TC-CHK-002: Verify checkout with empty first name', async ({ page }) => {

    // Open checkout page
    await cartPage.checkoutButton.click();

    // Verify checkout information page opens
    await expect(page).toHaveURL(/checkout-step-one\.html$/);

    // Leave first name empty
    await checkoutPage.fillCustomerInformation(
        '', 'Silva', '10100'
    );

    // Click Continue
    await checkoutPage.continueButton.click();

    // Verify error message is visible
    await expect(checkoutPage.errorMessage)
        .toBeVisible();

    // Verify correct error message
    await expect(checkoutPage.errorMessage)
        .toHaveText('Error: First Name is required');

    // Verify checkout has not continued
    await expect(page).toHaveURL(/checkout-step-one\.html$/);

});


test('TC-CHK-003: Verify checkout with empty postal code', async ({ page }) => {

    // Open checkout page
    await cartPage.checkoutButton.click();

    // Verify checkout information page opens
    await expect(page).toHaveURL(/checkout-step-one\.html$/);

    // Leave postal code empty
    await checkoutPage.fillCustomerInformation(
        'Raj', 'Silva', ''
    );

    // Click Continue
    await checkoutPage.continueButton.click();

    // Verify error message is visible
    await expect(checkoutPage.errorMessage)
        .toBeVisible();

    // Verify correct error message
    await expect(checkoutPage.errorMessage)
        .toHaveText('Error: Postal Code is required');

    // Verify checkout has not continued
    await expect(page).toHaveURL(/checkout-step-one\.html$/);

});
