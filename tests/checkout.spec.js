
import { test, expect } from '@playwright/test';

import { LoginPage } from '../Pages/LoginPage.js';
import { ProductPage } from '../Pages/ProductPage.js';
import { CartPage } from '../Pages/CartPage.js';
import { CheckoutPage } from '../Pages/CheckoutPage.js';

import loginData from '../test-data/login-data.json';
import checkoutData from '../test-data/checkout-data.json';


let loginPage;
let productPage;
let cartPage;
let checkoutPage;

const validData = checkoutData.validCheckout;


// Common setup

test.beforeEach(async ({ page }) => {

    // Initialize page objects
    loginPage = new LoginPage(page);
    productPage = new ProductPage(page);
    cartPage = new CartPage(page);
    checkoutPage = new CheckoutPage(page);

    // Open website
    await loginPage.goto();

    // Login using external test data
    await loginPage.login(
        loginData.validLogin.username,
        loginData.validLogin.password
    );

    await expect(page)
        .toHaveURL(/inventory\.html$/);

    // Add product to cart
    await productPage.addProductToCart(
        validData.productName
    );

    // Open shopping cart
    await productPage.shoppingCart.click();

    await expect(page)
        .toHaveURL(/cart\.html$/);

});


// Positive checkout test

test(`${validData.testId}: ${validData.description}`, async ({ page }) => {

    // Open checkout page
    await cartPage.checkoutButton.click();

    await expect(page)
        .toHaveURL(/checkout-step-one\.html$/);

    // Fill customer information using external data
    await checkoutPage.fillCustomerInformation(
        validData.firstName,
        validData.lastName,
        validData.postalCode
    );

    // Verify entered information
    await expect(checkoutPage.firstNameInput)
        .toHaveValue(validData.firstName);

    await expect(checkoutPage.lastNameInput)
        .toHaveValue(validData.lastName);

    await expect(checkoutPage.postalCodeInput)
        .toHaveValue(validData.postalCode);

    // Click Continue
    await checkoutPage.continueButton.click();

    // Verify checkout overview page
    await expect(page)
        .toHaveURL(/checkout-step-two\.html$/);

    // Verify correct product
    await expect(checkoutPage.productName)
        .toHaveText(validData.productName);

    // Verify product quantity
    await expect(checkoutPage.productQuantity)
        .toHaveText(validData.quantity);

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
    await expect(page)
        .toHaveURL(/checkout-complete\.html$/);

    // Verify order confirmation
    await expect(checkoutPage.confirmationMessage)
        .toHaveText(validData.expectedConfirmation);

    // Verify shopping cart is cleared
    await expect(productPage.cartBadge)
        .toBeHidden();

});


// Data-driven negative checkout tests

for (const data of checkoutData.invalidCheckouts) {

    test(`${data.testId}: ${data.description}`, async ({ page }) => {

        // Open checkout page
        await cartPage.checkoutButton.click();

        await expect(page)
            .toHaveURL(/checkout-step-one\.html$/);

        // Fill customer information using external data
        await checkoutPage.fillCustomerInformation(
            data.firstName,
            data.lastName,
            data.postalCode
        );

        // Click Continue
        await checkoutPage.continueButton.click();

        // Verify error message is visible
        await expect(checkoutPage.errorMessage)
            .toBeVisible();

        // Verify expected error message
        await expect(checkoutPage.errorMessage)
            .toHaveText(data.expectedError);

        // Verify checkout has not continued
        await expect(page)
            .toHaveURL(/checkout-step-one\.html$/);

    });

}
