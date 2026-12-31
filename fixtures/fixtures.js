
// @ts-check

import { test as base } from '@playwright/test';

import { LoginPage } from '../Pages/LoginPage.js';
import { ProductPage } from '../Pages/ProductPage.js';
import { CartPage } from '../Pages/CartPage.js';
import { CheckoutPage } from '../Pages/CheckOutPage.js';


/**
 * @typedef {Object} CustomFixtures
 * @property {LoginPage} loginPage
 * @property {ProductPage} productPage
 * @property {CartPage} cartPage
 * @property {CheckoutPage} checkoutPage
 */


/** @type {import('@playwright/test').TestType<
 * import('@playwright/test').PlaywrightTestArgs &
 * import('@playwright/test').PlaywrightTestOptions &
 * CustomFixtures,
 * import('@playwright/test').PlaywrightWorkerArgs &
 * import('@playwright/test').PlaywrightWorkerOptions
 * >}
 */
export const test = base.extend({

    loginPage: async ({ page }, use) => {

        const loginPage = new LoginPage(page);

        await use(loginPage);

    },

    productPage: async ({ page }, use) => {

        const productPage = new ProductPage(page);

        await use(productPage);

    },

    cartPage: async ({ page }, use) => {

        const cartPage = new CartPage(page);

        await use(cartPage);

    },

    checkoutPage: async ({ page }, use) => {

        const checkoutPage = new CheckoutPage(page);

        await use(checkoutPage);

    }

});

export { expect } from '@playwright/test';
