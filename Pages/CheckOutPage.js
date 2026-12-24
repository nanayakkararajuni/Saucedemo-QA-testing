
export class CheckoutPage {

    constructor(page) {

        this.page = page;

        // Checkout Step 1 - Customer information

        this.firstNameInput = page.getByPlaceholder('First Name');

        this.lastNameInput = page.getByPlaceholder('Last Name');

        this.postalCodeInput = page.getByPlaceholder('Zip/Postal Code');

        this.continueButton = page.getByRole('button', {
            name: 'Continue',
            exact: true
        });

        this.errorMessage = page.locator('[data-test="error"]');


        // Checkout Step 2 - Order overview

        this.productName = page.locator('.inventory_item_name');

        this.productQuantity = page.locator('.cart_quantity');

        this.subtotalLabel = page.locator('.summary_subtotal_label');

        this.taxLabel = page.locator('.summary_tax_label');

        this.totalLabel = page.locator('.summary_total_label');

        this.finishButton = page.getByRole('button', {
            name: 'Finish',
            exact: true
        });


        // Checkout Step 3 - Order confirmation

        this.confirmationMessage = page.locator('.complete-header');

    }


    // Fill customer information

    async fillCustomerInformation(firstName, lastName, postalCode) {

        await this.firstNameInput.fill(firstName);

        await this.lastNameInput.fill(lastName);

        await this.postalCodeInput.fill(postalCode);

    }


    // Get subtotal as a number

    async getSubtotal() {

        const subtotalText = await this.subtotalLabel.textContent();

        return Number(subtotalText.replace('Item total: $', ''));

    }


    // Get tax as a number

    async getTax() {

        const taxText = await this.taxLabel.textContent();

        return Number(taxText.replace('Tax: $', ''));

    }


    // Get total as a number

    async getTotal() {

        const totalText = await this.totalLabel.textContent();

        return Number(totalText.replace('Total: $', ''));

    }

}
