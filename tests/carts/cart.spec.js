import { test, expect } from '../../fixtures/fixtures.js';

test('add product to cart and check if its added to cart', async ({ cartPage }) => {
  await cartPage.addProductToCartByName('Blue Top', { viewCart: false });
  await cartPage.addProductToCartByName('Men Tshirt', { viewCart: true });

  await expect(cartPage.cartRows).toHaveCount(2);

  const firstRow = cartPage.getCartRowByName('Blue Top');
  await expect(firstRow.locator('.cart_price p')).toHaveText('Rs. 500');
  await expect(firstRow.locator('.cart_quantity button')).toHaveText('1');
  await expect(firstRow.locator('.cart_total_price')).toHaveText('Rs. 500')

  const secondRow = cartPage.getCartRowByName('Men Tshirt');
  await expect(secondRow.locator('.cart_price p')).toHaveText('Rs. 400');
  await expect(secondRow.locator('.cart_quantity button')).toHaveText('1');
  await expect(secondRow.locator('.cart_total_price')).toHaveText('Rs. 400')

})
