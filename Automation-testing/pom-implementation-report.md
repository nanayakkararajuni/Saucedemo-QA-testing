# Page Object Model (POM) Implementation Report

## 1. Project Information

| Field | Details |
|---|---|
| Project | SauceDemo QA Automation Portfolio |
| Automation Tool | Playwright |
| Programming Language | JavaScript |
| Design Pattern | Page Object Model (POM) |
| Execution Date | December 24, 2026 |
| Browsers | Chromium, Firefox, WebKit |

## 2. Objective

The objective of this implementation was to refactor the existing automated test scripts using the Page Object Model design pattern to improve code reusability, readability, maintainability and separation of concerns while preserving existing test coverage.

## 3. Problems Identified Before Refactoring

- Repeated locators across multiple test cases.
- Duplicated login operations.
- Repeated product and checkout interactions.
- Page interactions and test assertions mixed together.
- Increased maintenance effort when UI elements change.

## 4. Implemented Page Objects

| Page Object | Responsibility |
|---|---|
| LoginPage.js | Login operations and authentication locators |
| ProductPage.js | Product interactions, sorting and cart navigation |
| CartPage.js | Cart item verification, removal and checkout navigation |
| CheckoutPage.js | Customer information, price extraction and order completion |

## 5. Improvements After Refactoring

- Centralized element locators.
- Created reusable methods.
- Reduced code duplication.
- Implemented parameterized methods.
- Improved test readability.
- Separated page interactions from test assertions.
- Preserved all 15 original automated test cases.

## 6. Challenges and Resolutions

| Challenge | Resolution |
|---|---|
| Class name mismatch | Corrected exported and imported class names |
| Missing await keywords | Applied async/await correctly |
| Incorrect variable scope | Initialized page objects inside beforeEach() |
| Incorrect locator usage | Reused centralized and nested locators |
| Navigation synchronization | Added URL verification assertions |
| Repeated product operations | Created reusable product interaction methods |

## 7. Cross-Browser Regression Results

| Module | Chromium | Firefox | WebKit | Total Passed |
|---|---:|---:|---:|---:|
| Login | 5 | 5 | 5 | 15 |
| Products | 4 | 4 | 4 | 12 |
| Cart | 3 | 3 | 3 | 9 |
| Checkout | 3 | 3 | 3 | 9 |
| **Total** | **15** | **15** | **15** | **45** |

### Execution Summary

- Unique Test Cases: 15
- Total Test Executions: 45
- Passed: 45
- Failed: 0
- Flaky: 0
- Skipped: 0
- Pass Rate: 100%
- Execution Duration: 2.8 minutes

## 8. Execution Command

`npx playwright test --workers=1`

## 9. Testing Evidence

![Full POM Regression Results](automation-evidence/POM/Full-POM-Regression-Results.png)

## 10. Conclusion

The Page Object Model design pattern was successfully implemented across all four automation modules. All 45 cross-browser regression test executions passed following the refactoring.

The automation framework is now more maintainable, reusable and readable while preserving the original test coverage.