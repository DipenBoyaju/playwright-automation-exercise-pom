import { test, expect } from '../../fixtures/login-fixture.js';
import LoginSignupPage from '../../pages/LoginSignupPage.js';
import { createTestUser } from '../../data/testData';

test.only('register a new user account, verify its created successfully and then delete the account', async ({ loginPage, page }) => {
  // const loginPage = new LoginSignupPage(page);
  const user = createTestUser();

  await loginPage.open();
  await loginPage.startSignup(user.name, user.email);
  await loginPage.completeRegistration(user);
  await loginPage.clickAccountCreationButton()

  await expect(loginPage.accountCreatedTitle).toHaveText('Account Created!');
  await loginPage.continueButton.click();
  await expect(page.getByText(`Logged in as ${user.name}`)).toBeVisible();

  await loginPage.deleteAccountLink.click();
  await expect(loginPage.accountDeletedTitle).toHaveText('Account Deleted!');
  await loginPage.deletedContinueButton.click();
})

test('block signup with an already registered email', async ({ loginPage, page }) => {
  // const loginPage = new LoginSignupPage(page);
  const user = createTestUser();

  await loginPage.open();
  await loginPage.startSignup(user.name, user.email);
  await loginPage.completeRegistration(user);
  await loginPage.clickAccountCreationButton()

  await expect(loginPage.accountCreatedTitle).toHaveText('Account Created!');
  await loginPage.continueButton.click();
  await expect(page.getByText(`Logged in as ${user.name}`)).toBeVisible();

  await loginPage.logoutLink.click();

  await loginPage.startSignup(user.name, user.email)
  await expect(loginPage.signupErrorMessage).toHaveText('Email Address already exist!');
})