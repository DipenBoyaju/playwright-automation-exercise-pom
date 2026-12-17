class CartPage {
  constructor(page) {
    this.page = page;

    this.productCard = page.locator('.features_items .product-image-wrapper');

    // Added modal popup
    this.cartModel = page.locator('#cartModal');
    this.continueShoppingButton = page.locator('#cartModal button.close-modal')
    this.viewCartLink = page.locator('#cartModal a[href="/view_cart"]');

    // Cart table
    this.cartRows = page.locator('#cart_info_table tbody tr');
  }

  async addProductToCartByName(productName, { viewCart = false } = {}) {
    const card = this.productCard.filter({ has: this.page.locator('.productinfo p', { hasText: productName }) }).first();

    await card.hover();
    await card.locator('.product-overlay a.add-to-cart').click();

    await this.cartModel.waitFor({ state: 'visible' });
    if (viewCart) {
      await this.viewCartLink.click();
    } else {
      await this.continueShoppingButton.click();
    }
  }

  getCartRowByName(productName) {
    return this.cartRows.filter({
      has: this.page.locator('.cart_description h4 a', { hasText: productName }),
    });
  }
}

export default CartPage;