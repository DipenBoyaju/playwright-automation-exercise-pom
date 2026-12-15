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