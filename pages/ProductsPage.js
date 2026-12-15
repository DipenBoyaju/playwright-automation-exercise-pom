import { baseUrl } from "../data/testData.js";

class ProductPage {
  constructor(page) {
    this.page = page;

    // Product listing and headings
    this.homePageHeading = page.locator('.carousel-inner h1').first();
    this.pageHeading = page.locator('.features_items h2.title');
    this.productCards = page.locator('.features_items .product-image-wrapper');
    this.productNames = page.locator('.features_items .productinfo p');

    // Search bar 
    this.searchInput = page.locator('#search_product');
    this.searchButton = page.locator('#submit_search');

    // Left sidebar category & brand filters
    this.categoryPanel = page.locator('.left-sidebar .category-products');
    this.brandPanel = page.locator('.left-sidebar .brands_products');

    // Links and buttons
    this.productPageLink = page.getByRole('link', { name: /products/i, exact: true });
    this.viewProductLink = page.getByRole('link', { name: 'View Product' });
    this.addToCartButton = page.locator('button.cart');

    // Product detail page (/product_details/:id)
    this.productDetailName = page.locator('.product-information h2');
    this.productDetailCategory = page.locator('.product-information p').filter({ hasText: 'Category:' });
    this.productDetailPrice = page.locator('.product-information span span');
    this.productDetailAvailability = page.locator('.product-information p').filter({ hasText: 'Availability:' });
    this.productDetailCondition = page.locator('.product-information p').filter({ hasText: 'Condition:' });
    this.productDetailBrand = page.locator('.product-information p').filter({ hasText: 'Brand:' });

    // Product review form 
    this.reviewHeading = page.locator('a[href="#reviews"]');
    this.reviewNameInput = page.locator("#name");
    this.reviewEmailInput = page.locator("#email");
    this.reviewTextArea = page.locator("#review");
    this.reviewButton = page.locator("#button-review");
    this.reviewSuccessAlert = page.locator('#review-section .alert-success');
  }

  async openHomepage() {
    await this.page.goto(`${baseUrl}`)
  }

  async openProductDetailsByName(productName) {
    const matchingCard = this.productCards.filter({ has: this.page.locator('.productinfo p', { hasText: productName }) });
    await matchingCard.first().getByRole('link', { name: 'View Product' }).click();
  }

  async searchProduct(keyword) {
    await this.searchInput.fill(keyword);
    await this.searchButton.click();
  }

  async filterByCategory(category, subCategory) {
    await this.categoryPanel.locator(`a[href="#${category}"]`).click();
    await this.categoryPanel.locator(`#${category}`).getByRole('link', { name: subCategory, exact: true }).click();
  }

  async filterByBrand(brandName) {
    await this.brandPanel.locator(`a[href="/brand_products/${brandName}"]`).click();
  }

  async submitReview(name, email, reviewText) {
    await this.reviewNameInput.fill(name);
    await this.reviewEmailInput.fill(email);
    await this.reviewTextArea.fill(reviewText);
    await this.reviewButton.click();
  }
}

export default ProductPage;