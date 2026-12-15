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

## 2. Products, Search and Review

| TC ID | Type | Title | Preconditions | Test Steps | Test Data | Expected Result | Automation Status |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **TC_PROD_001** | Positive | Display all products and open product details | User navigates to `/products` via navbar | 1. Open homepage and click **Products**.<br>2. Verify product list count.<br>3. Click **View Product** for `"Blue Top"`. | Product: `Blue Top` | Heading shows `ALL PRODUCTS`, card count is greater than 0, and detail page shows name, category, price (`Rs.`), availability, condition, and brand. | Automated (`tests/products/products.spec.js`) |
| **TC_PROD_002** | Positive | Search for an existing product by keyword | User is on `/products` | 1. Enter keyword in search input.<br>2. Click **Search** button. | Keyword: `Blue Top` | Heading shows `SEARCHED PRODUCTS` and matching product `"Blue Top"` is visible. | Automated (`tests/products/products.spec.js`) |
| **TC_PROD_003** | Negative | Show zero results for non-existent keyword | User is on `/products` | 1. Enter non-existent keyword in search input.<br>2. Click **Search** button. | Keyword: `xyznonexistentproduct123` | Heading shows `SEARCHED PRODUCTS` and product card count is `0`. | Automated (`tests/products/products.spec.js`) |
| **TC_PROD_004** | Positive | Filter products by category and subcategory | User is on `/products` | 1. Expand `Women` and click `Dress`.<br>2. Expand `Men` and click `Tshirts`. | Categories: `Women > Dress`, `Men > Tshirts` | Heading updates to `WOMEN - DRESS PRODUCTS` and then `MEN - TSHIRTS PRODUCTS`. | Automated (`tests/products/products.spec.js`) |
| **TC_PROD_005** | Positive | Filter products by brand name | User is on `/products` | 1. Click `Polo` under Brands.<br>2. Click `H&M` under Brands. | Brands: `Polo`, `H&M` | Heading updates to `BRAND - POLO PRODUCTS` and then `BRAND - H&M PRODUCTS`. | Automated (`tests/products/products.spec.js`) |
| **TC_PROD_006** | Positive | Submit a review on a product detail page | User is on `/products` | 1. Open **View Product** for `"Blue Top"`.<br>2. Fill Name, Email, and Review.<br>3. Click **Submit**. | Name: `Tony Stank`<br>Email: `tonystank@gmail.com`<br>Review: `Great fabric quality and comfortable fit.` | Confirmation message `"Thank you for your review."` appears in the review section. | Automated (`tests/products/products.spec.js`) |
