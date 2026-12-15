import { test as base, expect } from "@playwright/test";
import LoginSignupPage from "../pages/LoginSignupPage.js";
import ProductPage from '../pages/ProductsPage.js';


export const test = base.extend({
  loginPage: async ({ page }, use) => {
    const loginPage = new LoginSignupPage(page);
    await loginPage.open();
    await use(loginPage);
  },

  productPage: async ({ page }, use) => {
    const productPage = new ProductPage(page);
    await productPage.openHomepage();
    await expect(productPage.homePageHeading).toHaveText("AutomationExercise");
    await productPage.productPageLink.click();
    await expect(productPage.allProductsHeading).toHaveText(/All Products/i);
    await use(productPage);
  }
});

export { expect };