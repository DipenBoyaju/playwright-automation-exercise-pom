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

test.only('show zero matching products for a non-existent keyword', async ({ productPage }) => {
  await productPage.searchProduct('xyznonexistentproduct123');

  await expect(productPage.pageHeading).toHaveText(/searched products/i);
  await expect(productPage.productCards).toHaveCount(0);
})