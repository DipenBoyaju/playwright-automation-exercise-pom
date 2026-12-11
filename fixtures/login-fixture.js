import { test as base, expect } from "@playwright/test";
import LoginSignupPage from "../pages/LoginSignupPage.js";


export const test = base.extend({
  loginPage: async ({ page }, use) => {
    const loginPage = new LoginSignupPage(page);
    await loginPage.open();
    await use(loginPage);
  }
});

export { expect };