// import { test, expect } from "@playwright/test";
// import LoginSignupPage from "../../pages/LoginSignupPage";
import { test, expect } from '../../fixtures/login-fixture.js'

// test.beforeEach(async ({ page }) => {
//   const loginPage = new LoginSignupPage(page);
//   await loginPage.open();
// })

test('login with valid creadentials', async ({ loginPage, page }) => {
  // const loginPage = new LoginSignupPage(page);
  await loginPage.login("tonystank@gmail.com", "tonystank");
  await expect(page.getByText('Logged in as Tony Stank')).toBeVisible();
})

test('show error for invalid email', async ({ loginPage, page }) => {
  // const loginPage = new LoginSignupPage(page);
  await loginPage.login("wrong@gmail.com", "tonystank");
  await expect(loginPage.loginErrorMessage).toHaveText('Your email or password is incorrect!')
})

test('show error for invalid password', async ({ loginPage, page }) => {
  // const loginPage = new LoginSignupPage(page);
  await loginPage.login("tonystank@gmail.com", "tonystank2");
  await expect(loginPage.loginErrorMessage).toHaveText('Your email or password is incorrect!')
})