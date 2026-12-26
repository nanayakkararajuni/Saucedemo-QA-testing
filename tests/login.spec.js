
// @ts-check

import { test, expect } from '@playwright/test';
import { LoginPage } from '../Pages/LoginPage.js';
import loginData from '../test-data/login-data.json';


test.describe('Login Module', () => {

    /**
     * @type {LoginPage}
     */
    let loginPage;


    // Common setup for every test

    test.beforeEach(async ({ page }) => {

        loginPage = new LoginPage(page);

        await loginPage.goto();

    });


    // Positive login test

    test(`${loginData.validLogin.testId}: ${loginData.validLogin.description}`, async ({ page }) => {

        // Login using external test data
        await loginPage.login(
            loginData.validLogin.username,
            loginData.validLogin.password
        );

        // Verify successful login
        await expect(page)
            .toHaveURL('https://www.saucedemo.com/inventory.html');

        // Verify Products page is visible
        await expect(page.getByText('Products', {
            exact: true
        })).toBeVisible();

    });


    // Data-driven negative login tests

    for (const data of loginData.invalidLogins) {

        test(`${data.testId}: ${data.description}`, async ({ page }) => {

            // Login using external test data
            await loginPage.login(
                data.username,
                data.password
            );

            // Verify error message is visible
            await expect(loginPage.errorMessage)
                .toBeVisible();

            // Verify expected error message
            await expect(loginPage.errorMessage)
                .toContainText(data.expectedError);

            // Verify user remains on login page
            await expect(page)
                .toHaveURL('https://www.saucedemo.com/');

        });

    }

});
