import { test, expect } from "../../fixtures/fixtures.js";


test('display all products and open product details page', async ({ productPage }) => {
  const count = await productPage.productCards.count();
  await expect(count).toBeGreaterThan(0);

  await productPage.openProductDetailsByName('Blue Top');

  await expect(productPage.productDetailName).toHaveText('Blue Top');
  await expect(productPage.productDetailCategory).toContainText('Category:');
  await expect(productPage.productDetailPrice).toContainText('Rs.');
  await expect(productPage.productDetailAvailability).toContainText('Availability:');
  await expect(productPage.productDetailCondition).toContainText('Condition:');
  await expect(productPage.productDetailBrand).toContainText('Brand:');
})

test('Search for an existing product by keyword', async ({ productPage }) => {
  await productPage.searchProduct('Blue Top');

  await expect(productPage.pageHeading).toHaveText(/searched products/i);
  await expect(productPage.productNames).toContainText(/blue top/i);
})

test('show zero matching products for a non-existent keyword', async ({ productPage }) => {
  await productPage.searchProduct('xyznonexistentproduct123');

  await expect(productPage.pageHeading).toHaveText(/searched products/i);
  await expect(productPage.productCards).toHaveCount(0);
})

test('filter products by category and subcategory', async ({ productPage }) => {
  await productPage.filterByCategory('Women', 'Dress');
  await expect(productPage.pageHeading).toHaveText(/women - dress products/i);

  await productPage.filterByCategory('Men', 'Tshirts');
  await expect(productPage.pageHeading).toHaveText(/men - tshirts products/i);
})

test('Filter products by brand', async ({ productPage }) => {
  await productPage.filterByBrand('Polo');
  await expect(productPage.pageHeading).toHaveText(/brand - polo products/i);

  await productPage.filterByBrand('H&M');
  await expect(productPage.pageHeading).toHaveText(/brand - h&m products/i);
})

test.only('Submit review on a product detail page', async ({ productPage }) => {
  await productPage.openProductDetailsByName('Blue Top');
  await expect(productPage.productDetailName).toHaveText('Blue Top');
  await expect(productPage.reviewHeading).toBeVisible();

  await productPage.submitReview(
    'Tony Stank',
    'tonystank@gmail.com',
    'Great fabric quality and comfortable fit.'
  );

  await expect(productPage.reviewSuccessAlert).toBeVisible();
  await expect(productPage.reviewSuccessAlert).toContainText('Thank you for your review.');
})