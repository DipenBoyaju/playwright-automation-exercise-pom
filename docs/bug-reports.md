# Bug Reports — Automation Exercise

Defects identified during manual exploratory testing and automated test execution.

---

## BUG_001: Signup form accepts incomplete email addresses without a valid domain

* **Status:** Open
* **Module:** Authentication — New User Signup
* **Severity:** Medium
* **Priority:** Medium
* **Environment:** Web (`https://automationexercise.com/login`), Chromium / Playwright
* **Preconditions:** User is on the `/login` page under the **New User Signup!** section.

### Steps to Reproduce
1. Navigate to `https://automationexercise.com/login`.
2. Enter a valid name in the **Name** field (e.g., `Test User`).
3. Enter an incomplete email address containing `@` without a domain in the **Email Address** field (e.g., `example@` or `somth@test`).
4. Click the **Signup** button.

### Test Data
* **Name:** `Test User`
* **Email:** `example@` (and `somth@`)

### Expected Result
Form submission should be blocked, and a validation message should prompt the user to enter a complete, valid email address with a domain (e.g., `user@example.com`).

### Actual Result
Client-side validation passes as long as an `@` symbol is present (or triggers only a generic browser tooltip for trailing `@` depending on input), allowing malformed email formats without a valid top-level domain to proceed toward account registration instead of enforcing proper email validation.