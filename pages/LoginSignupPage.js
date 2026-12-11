import { baseUrl } from "../data/testData.js";

class LoginSignupPage {

  constructor(page) {
    this.page = page;

    // Signup form
    this.signupNameInput = page.locator('[data-qa="signup-name"]');
    this.signupEmailInput = page.locator('[data-qa="signup-email"]');
    this.signupButton = page.locator('[data-qa="signup-button"]');
    this.signupErrorMessage = page.locator('.signup-form p');

    // Account details form
    this.mrTitleRadio = page.locator('#id_gender1');
    this.mrsTitleRadio = page.locator('#id_gender2');
    this.NameInput = page.locator('[data-qa="name"]');
    this.emailInput = page.locator('[data-qa="email"]');
    this.passwordInput = page.locator('[data-qa="password"]');
    this.dobDaySelect = page.locator('[data-qa="days"]')
    this.dobMonthSelect = page.locator('[data-qa="months"]');
    this.dobYearSelect = page.locator('[data-qa="years"]');
    this.newsletterCheckbox = page.locator('#newsletter');
    this.offersCheckbox = page.locator('#optin');

    // Address details form
    this.firstNameInput = page.locator('[data-qa="first_name"]');
    this.lastNameInput = page.locator('[data-qa="last_name"]');
    this.companyInput = page.locator('[data-qa="company"]');
    this.address1Input = page.locator('[data-qa="address"]');
    this.address2Input = page.locator('[data-qa="address2"]');
    this.countrySelect = page.locator('[data-qa="country"]');
    this.stateInput = page.locator('[data-qa="state"]');
    this.cityInput = page.locator('[data-qa="city"]');
    this.zipcodeInput = page.locator('[data-qa="zipcode"]');
    this.mobileNumberInput = page.locator('[data-qa="mobile_number"]');
    this.createAccountButton = page.locator('[data-qa="create-account"]');

    // Account creation confirmation
    this.accountCreatedTitle = page.locator('[data-qa="account-created"]');
    this.continueButton = page.locator('[data-qa="continue-button"]');


    // Login form
    this.loginEmailInput = page.locator('[data-qa="login-email"]');
    this.loginPasswordInput = page.locator('[data-qa="login-password"]');
    this.loginButton = page.locator('[data-qa="login-button"]');
    this.loginErrorMessage = page.locator('.login-form p');

    // Logout 
    this.logoutLink = page.getByRole('link', { name: 'Logout' });

    // Delete account
    this.deleteAccountLink = page.getByRole('link', { name: 'Delete Account' })
    this.accountDeletedTitle = page.locator('[data-qa="account-deleted"]');
    this.deletedContinueButton = page.locator('[data-qa="continue-button"]');
  }

  async open() {
    await this.page.goto(`${baseUrl}/login`);
  }

  async startSignup(name, email) {
    await this.signupNameInput.fill(name);
    await this.signupEmailInput.fill(email);
    await this.signupButton.click();
  }

  async completeRegistration(user) {
    if (user.title === 'Mrs.') {
      await this.mrsTitleRadio.check();
    } else {
      await this.mrTitleRadio.check();
    }
    await this.passwordInput.fill(user.password);
    if (user.dob) {
      await this.dobDaySelect.selectOption(user.dob.day);
      await this.dobMonthSelect.selectOption(user.dob.month);
      await this.dobYearSelect.selectOption(user.dob.year);
    }
    await this.newsletterCheckbox.check();
    await this.offersCheckbox.check();

    await this.firstNameInput.fill(user.firstName);
    await this.lastNameInput.fill(user.lastName);
    await this.address1Input.fill(user.address);
    await this.countrySelect.selectOption(user.country);
    await this.stateInput.fill(user.state);
    await this.cityInput.fill(user.city);
    await this.zipcodeInput.fill(user.zipCode);
    await this.mobileNumberInput.fill(user.mobileNumber);
  }

  async clickAccountCreationButton() {
    await this.createAccountButton.click();
  }

  async login(email, password) {
    await this.loginEmailInput.fill(email);
    await this.loginPasswordInput.fill(password);
    await this.loginButton.click();
  }
}

export default LoginSignupPage;