# Data-Driven Testing (DDT) Implementation Report

## 1. Project Overview

| Item | Description |
|---|---|
| Project | SauceDemo QA Automation Portfolio |
| Automation framework | Playwright |
| Programming language | JavaScript |
| Design pattern | Page Object Model (POM) |
| Test data format | JSON |
| Browsers | Chromium, Firefox and WebKit |

## 2. Objective

The objective of this implementation was to separate test data from automation logic, reduce repeated test code and improve the maintainability and scalability of the test suite.

## 3. Data-Driven Testing Approach

Data-Driven Testing allows the same test logic to execute with different input values and expected results. Test datasets are maintained separately from test scripts in JSON files. Each negative scenario is registered as an independent Playwright test using a `for...of` loop, preserving individual test IDs and reporting.

## 4. Framework Structure

```text
Pages/
├── LoginPage.js
└── CheckOutPage.js
test-data/
├── login-data.json
└── checkout-data.json
tests/
├── login.spec.js
└── checkout.spec.js
```

The page objects contain reusable interactions, the JSON files contain inputs and expected outcomes, and the test scripts perform actions and assertions. The framework was subsequently enhanced with custom fixtures for page object initialization.

## 5. Login Module

The `test-data/login-data.json` dataset contains a valid login scenario and an array of invalid login scenarios.

| Test ID | Scenario | Expected outcome |
|---|---|---|
| TC-LOGIN-001 | Valid credentials | Successful login and inventory page displayed |
| TC-LOGIN-002 | Incorrect password | Invalid credentials error |
| TC-LOGIN-003 | Empty username | Username required error |
| TC-LOGIN-004 | Empty password | Password required error |
| TC-LOGIN-005 | Locked-out user | Locked-out user error |

The valid scenario verifies successful navigation and product page visibility. The invalid scenarios verify the expected error and that the user remains on the login page.

## 6. Checkout Module

The `test-data/checkout-data.json` dataset contains valid checkout information and an array of invalid checkout scenarios.

| Test ID | Scenario | Expected outcome |
|---|---|---|
| TC-CHK-001 | Valid customer information | Successful order completion |
| TC-CHK-002 | Empty first name | First name required error |
| TC-CHK-003 | Empty postal code | Postal code required error |

The successful checkout scenario also verifies order information and the calculated total. The invalid scenarios verify the expected validation message and that checkout does not progress beyond the customer information step.

## 7. Reusable Test Execution

The following simplified example illustrates how the current fixture-based framework executes the negative login dataset:

```javascript
for (const data of loginData.invalidLogins) {
    test(`${data.testId}: ${data.description}`, async ({ page, loginPage }) => {
        await loginPage.login(data.username, data.password);
        await expect(loginPage.errorMessage).toBeVisible();
        await expect(loginPage.errorMessage).toContainText(data.expectedError);
        await expect(page).toHaveURL('/');
    });
}
```

This illustrative excerpt assumes the shared login navigation hook, fixture imports, JSON import and configured base URL are already present. The current framework also includes smoke and regression tags, omitted here for clarity.

The loop registers a separate test for each dataset entry. Adding another scenario that follows the same test flow generally requires a new dataset entry rather than duplicating the test body.

## 8. Cross-Browser Regression Results

The completed framework subsequently achieved the following reported regression results:

| Module | Unique tests | Chromium | Firefox | WebKit | Passed |
|---|---:|---:|---:|---:|---:|
| Login | 5 | 5 | 5 | 5 | 15 |
| Products | 4 | 4 | 4 | 4 | 12 |
| Cart | 3 | 3 | 3 | 3 | 9 |
| Checkout | 3 | 3 | 3 | 3 | 9 |
| **Total** | **15** | **15** | **15** | **15** | **45** |

- DDT-covered modules: 2 (Login and Checkout).
- Unique scenarios in these modules: 8.
- Cross-browser executions for these modules: 24.
- Full framework regression executions: 45.
- Reported final regression pass rate: 100%.

The Products and Cart tests are included in the full regression results but are not counted as DDT-covered scenarios in this report. No unverified execution duration is recorded.

## 9. Execution Commands

Run these commands from the repository root:

```bash
npx playwright test login.spec.js
npx playwright test checkout.spec.js
npx playwright test
npx playwright show-report
```

## 10. Testing Evidence

### Login DDT Regression Results

![Login DDT regression results](automation-evidence/DDT/Login-DDT-Regression-Results.png)

### Full DDT Regression Results

![Full DDT regression results](automation-evidence/DDT/Full-DDT-Regression-Results.png)

## 11. Benefits and Considerations

- Separates test data from test execution logic.
- Reduces duplication for scenarios with a shared workflow.
- Allows independent reporting through unique test identifiers.
- Simplifies maintenance and expansion of test coverage.
- Supports positive and negative testing with the same reusable page objects.
- Keeps application-specific test data separate from environment configuration.

DDT is most useful when scenarios share a common workflow. Scenarios with substantially different actions or business rules may be clearer as separate tests. Public SauceDemo demonstration credentials can be used for this portfolio, but real credentials and secrets should not be committed to version control.

## 12. Conclusion

Data-Driven Testing was implemented for Login and Checkout using external JSON datasets and reusable Playwright test logic. Combined with POM, the approach improves maintainability and makes it easier to extend scenario coverage. Subsequent full cross-browser regression testing achieved 45 successful executions across Chromium, Firefox and WebKit, based on the recorded project results.
