
export class CartPage {

    constructor(page) {

        this.page = page;

        this.cartItems = page.locator('.cart_item');

        this.cartProductNames = page.locator(
            '.cart_item .inventory_item_name'
        );

        this.removeButtons = page.getByRole('button', {
            name: 'Remove',
            exact: true
        });

        this.checkoutButton = page.getByRole('button', {
            name: 'Checkout',
            exact: true
        });

    }

}
