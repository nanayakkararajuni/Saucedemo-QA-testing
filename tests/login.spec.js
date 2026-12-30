
// @ts-check

import { test, expect } from '../fixtures/fixtures.js';
import loginData from '../test-data/login-data.json';


test.describe('Login Module', () => {

    // Common setup
    test.beforeEach(async ({ loginPage }) => {

        await loginPage.goto();

    });


    // Positive login test

    test(`${loginData.validLogin.testId}: ${loginData.validLogin.description}`, { tag: ['@smoke', '@regression'] }, async ({ page, loginPage }) => {

        await loginPage.login(
            loginData.validLogin.username,
            loginData.validLogin.password
        );

        // Verify successful login
        await expect(page)
            .toHaveURL('/inventory.html');

        // Verify Products page is visible
        await expect(page.getByText('Products', {
            exact: true
        })).toBeVisible();

    });


    // Data-driven negative login tests

    for (const data of loginData.invalidLogins) {

        test(`${data.testId}: ${data.description}`,  { tag: '@regression' }, async ({ page, loginPage }) => {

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
                .toHaveURL('/');

        });

    }

});
