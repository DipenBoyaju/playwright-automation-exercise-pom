# Test Cases - Automation Exercise

Manual test case specifications mapped 1-to-1 with the automated playwright test suites.

## Summary

| Module | Total Cases | Automated | Spec File |
| :--- | :---: | :---: | :--- |
| Authentication (Login & Signup) | 4 | 4 | `tests/login.spec.js`, `tests/signup.spec.js` |
| Products & Search | 4 | Planned | `tests/products.spec.js` |

---

## 1. Authentication (Login & Signup)

| TC ID | Type | Title | Preconditions | Test Steps | Test Data | Expected Result | Automation Status |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **TC_AUTH_001** | Positive | Login with valid credentials | Registered user exists; user is on `/login` | 1. Enter valid email.<br>2. Enter valid password.<br>3. Click **Login**. | Email: `tonystank@gmail.com`<br>Password: `tonystank` | Redirected to home page; `"Logged in as Tony Stank"` is visible in navbar. | Automated (`tests/login.spec.js`) |
| **TC_AUTH_002** | Negative | Show error for invalid login credentials | User is on `/login` | 1. Enter unregistered email.<br>2. Enter password.<br>3. Click **Login**. | Email: `wrong@gmail.com`<br>Password: `tonystank` | Error message `"Your email or password is incorrect!"` is displayed. | Automated (`tests/login.spec.js`) |
| **TC_AUTH_003** | Positive | Register a new user account and delete account | Email is not registered; user is on `/login` | 1. Enter unique name and email, click **Signup**.<br>2. Fill Title, Password, DOB, and Address fields.<br>3. Click **Create Account** and **Continue**.<br>4. Click **Delete Account** and **Continue**. | Dynamic user via `createTestUser()` | `"Account Created!"` appears, `"Logged in as <name>"` is visible, and `"Account Deleted!"` displays after deletion. | Automated (`tests/signup.spec.js`) |
| **TC_AUTH_004** | Negative | Block signup with an already registered email | User account already exists; user is on `/login` | 1. Register a user, log in, and click **Logout**.<br>2. Enter the same name and email under New User Signup.<br>3. Click **Signup**. | Email & Name from newly created user | Error message `"Email Address already exist!"` is displayed. | Automated (`tests/signup.spec.js`) |

---

## 2. Products

| TC ID | Type | Title | Preconditions | Test Steps | Test Data | Expected Result | Automation Status |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **TC_PROD_001** | Positive | Display all products on products page | User navigates to `/products` | 1. Open `/products`.<br>2. Inspect page heading and product grid. | N/A | Heading displays `"ALL PRODUCTS"` and product cards count is greater than 0. | Planned (`tests/products.spec.js`) |
