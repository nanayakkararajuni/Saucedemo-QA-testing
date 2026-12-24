
export class ProductPage {

    constructor(page) {

        this.page = page;

        this.productList = page.locator('.inventory_list');

        this.products = page.locator('.inventory_item');

        this.productNames = page.locator('.inventory_item_name');

        this.productPrices = page.locator('.inventory_item_price');

        this.sortDropdown = page.locator('.product_sort_container');

        this.shoppingCart = page.locator('.shopping_cart_link');

        this.shoppingCartItem = page.locator('.cart_item');

        this.cartBadge = page.locator('.shopping_cart_badge');

        this.productDescriptions = page.locator('.inventory_item_desc');

        this.productImages = page.locator('.inventory_item img');

        this.detailsName = page.locator('.inventory_details_name');

        this.detailsDescription = page.locator('.inventory_details_desc');

        this.detailsPrice = page.locator('.inventory_details_price');

        this.detailsImage = page.locator('.inventory_details_img');

        this.productDescriptions = page.locator('.inventory_item_desc');
        this.image = page.locator('img');
    }

    async sortProducts(option) {
        await this.sortDropdown.selectOption(option);
    }

    async getProductPrices() {

        // Step 1 - Collect all product price texts
        const priceTexts = await this.productPrices.allTextContents();

        // Step 2 - Convert price strings into numbers
        const prices = priceTexts.map(price =>
            Number(price.replace('$', ''))
        );

        // Step 3 - Return the numerical array
        return prices;

    }

    async getProductNames() {

        const names = await this.productNames.allTextContents();

        return names;

    }

   

    getProduct(productName) {

        return this.products.filter({
            hasText: productName
        });

    }


getProduct(productName) {

    return this.products.filter({
        hasText: productName
    });

}

async addProductToCart(productName) {

    const product = this.getProduct(productName);

    await product.getByRole('button', {
        name: 'Add to cart',
        exact: true
    }).click();

}

getRemoveButton(productName) {

    return this.getProduct(productName).getByRole('button', {
        name: 'Remove',
        exact: true
    });

}






}
