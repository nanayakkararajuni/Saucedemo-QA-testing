
// @ts-check
import { test, expect } from '@playwright/test';
import { LoginPage } from '../Pages/LoginPage.js';

test.describe('Login Module', () => {

  /**
 * @type {LoginPage}
 */
  let loginPage;

  test.beforeEach(async ({ page }) => {

    loginPage = new LoginPage(page);

    await loginPage.goto();

  });

  test('TC-LOGIN-001: Verify login with valid credentials', async ({ page }) => {



    await loginPage.login('standard_user', 'secret_sauce');

    // Step 5 - Verify successful login
    await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');

    // Step 6 - Verify Products page is visible
    await expect(page.getByText('Products', { exact: true })).toBeVisible();

  });





  test('TC-LOGIN-002: Verify login with incorrect password', async ({ page }) => {





    await loginPage.login('standard_user', 'incorrect123');


    // Step 5 - Verify the error message
    await expect(loginPage.errorMessage)
      .toContainText('Username and password do not match any user in this service');

    // Step 6 - Verify user remains on the login page
    await expect(page).toHaveURL('https://www.saucedemo.com/');

  });









  test('TC-LOGIN-003: Verify login with empty username', async ({ page }) => {





    await loginPage.login('', 'secret_sauce');

    // Step 5 - Verify the error message
    await expect(loginPage.errorMessage)
      .toContainText('Username is required');

    // Step 6 - Verify user remains on the login page
    await expect(page).toHaveURL('https://www.saucedemo.com/');

  });








  test('TC-LOGIN-004: Verify login with empty password', async ({ page }) => {



    await loginPage.login('standard_user', '');

    // Step 5 - Verify the error message
    await expect(loginPage.errorMessage)
      .toContainText('Password is required');

    // Step 6 - Verify user remains on the login page
    await expect(page).toHaveURL('https://www.saucedemo.com/');

  });








  test('TC-LOGIN-005: Verify login with a locked-out user', async ({ page }) => {

    await loginPage.login('locked_out_user', 'secret_sauce');


    // Step 5 - Verify the error message
    await expect(loginPage.errorMessage)
      .toContainText('Sorry, this user has been locked out.');

    // Step 6 - Verify user remains on the login page
    await expect(page).toHaveURL('https://www.saucedemo.com/');

  })
});
