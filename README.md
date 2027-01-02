
# SauceDemo — QA Testing Portfolio

## 1. Project Overview

This project is a Software Quality Assurance (QA) portfolio based on the SauceDemo (Swag Labs) e-commerce web application.

The project demonstrates practical experience in manual software testing, test case design, test execution, defect reporting, browser automation, cross-browser testing, regression testing, and automation framework development using the Page Object Model (POM).

**Current Status:** In Progress — POM and DDT Implementation Completed

**Testing Approach:** Data-Driven Testing (DDT)

**Application Under Test:** https://www.saucedemo.com/

**Project Type:** Manual and Automated Software Testing

**Automation Framework:** Playwright with JavaScript

**Design Pattern:** Page Object Model (POM)

**Current Status:** In Progress — POM Implementation Completed

## 2. Project Objectives

- Understand and analyze application functionality.
- Design clear and effective test scenarios and test cases.
- Perform positive and negative functional testing.
- Compare actual results with expected results.
- Identify and document reproducible software defects.
- Prepare professional test execution reports.
- Automate functional test scenarios using Playwright and JavaScript.
- Verify application behavior across multiple browser engines.
- Perform regression testing after framework improvements.
- Develop a maintainable and reusable automation framework using POM.

## 3. Test Scope

### Features Included in Testing

#### Login Functionality

- Login with valid credentials.
- Login with invalid credentials.
- Login with an empty username.
- Login with an empty password.
- Login with a locked-out test account.

#### Product Listing

- Verify product visibility and information.
- Verify product sorting by price from low to high.
- Verify product sorting by price from high to low.
- Verify product details page.

#### Shopping Cart

- Add a product to the cart.
- Remove a product from the cart.
- Add multiple different products.
- Verify cart badge, product count and selected products.

#### Checkout Process

- Complete checkout with valid customer information.
- Verify empty first name validation.
- Verify empty postal code validation.
- Verify product quantity and order information.
- Verify subtotal, tax and total price calculation.
- Verify successful order confirmation.

#### Navigation and Logout

- Verify navigation between application pages.
- Verify logout functionality as part of the manual testing scope.

### Features Excluded from Testing

- Real payment processing.
- Advanced performance and load testing.
- Penetration testing.
- Backend database testing.

## 4. Testing Approach

The project applies the following testing techniques:

- Manual functional testing
- Positive testing
- Negative testing
- Exploratory testing
- End-to-end testing
- Automated functional testing
- Cross-browser testing
- Regression testing

Test cases include preconditions, test steps, expected results, actual results and execution status.

Confirmed defects are documented with reproduction steps and supporting evidence where available.

## 5. Tools and Technologies

| Tool / Technology | Purpose |
|---|---|
| Playwright | Browser automation |
| JavaScript | Automation scripting |
| Node.js | JavaScript runtime |
| npm | Dependency management |
| Git | Version control |
| GitHub | Source code management and portfolio documentation |
| Visual Studio Code | Code development |
| Markdown | Technical documentation and test reports |
| Chromium | Browser testing |
| Firefox | Browser testing |
| WebKit | Browser testing |
| Page Object Model | Automation framework design pattern |

## 6. Automation Test Coverage

A total of 15 unique automated test cases have been implemented across four functional modules.

| Module | Automated Test Cases |
|---|---:|
| Login | 5 |
| Products | 4 |
| Shopping Cart | 3 |
| Checkout | 3 |
| **Total** | **15** |

## 7. Page Object Model Architecture

The automation framework uses the Page Object Model design pattern to separate page interactions and locators from test logic and assertions.

| Page Object | Responsibility |
|---|---|
| LoginPage.js | Authentication and login operations |
| ProductPage.js | Product interactions, sorting and cart navigation |
| CartPage.js | Cart item interactions and checkout navigation |
| CheckoutPage.js | Customer information, price extraction and order completion |

### Benefits of POM Implementation

- Centralized element locators.
- Reduced code duplication.
- Reusable and parameterized methods.
- Improved test readability.
- Improved framework maintainability.
- Separation of concerns.
- Preservation of existing test coverage.

## 8. Cross-Browser Regression Results

The complete automation suite was executed across Chromium, Firefox and WebKit following the POM refactoring.

**Execution Date:** December 24, 2026

| Module | Chromium | Firefox | WebKit | Total Passed |
|---|---:|---:|---:|---:|
| Login | 5 | 5 | 5 | 15 |
| Products | 4 | 4 | 4 | 12 |
| Shopping Cart | 3 | 3 | 3 | 9 |
| Checkout | 3 | 3 | 3 | 9 |
| **Total** | **15** | **15** | **15** | **45** |


## Data-Driven Testing (DDT)

The automation framework implements Data-Driven Testing
using external JSON files to separate test data from
test scripts and reduce code duplication.

### Implemented Datasets

| Data File | Responsibility |
|---|---|
| login-data.json | Login credentials and expected error messages |
| checkout-data.json | Customer information and expected checkout results |

### Implementation

- External JSON test data files.
- Parameterized tests using for...of loops.
- Reusable positive and negative test scenarios.
- Integration with existing Page Object Model methods.
- Preservation of original test IDs and assertions.

### Benefits

- Reduced code duplication.
- Improved test data management.
- Improved automation framework maintainability.
- Easier addition of new test datasets.
- Independent execution and reporting of each test case.

### Regression Results

All 45 cross-browser test executions passed successfully
following the Data-Driven Testing implementation.

![Full DDT Regression Results](Automation-testing/automation-evidence/DDT/Full-DDT-Regression-Results.png)


### Execution Summary

| Metric | Result |
|---|---:|
| Unique test cases | 15 |
| Total test executions | 45 |
| Passed | 45 |
| Failed | 0 |
| Flaky | 0 |
| Skipped | 0 |
| Pass rate | 100% |
| Execution duration | 2.8 minutes |

All 45 test executions passed successfully after the Page Object Model refactoring.

### Regression Testing Evidence

![Full POM Regression Results](Automation-testing/automation-evidence/POM/Full-POM-Regression-Results.png)

## 9. Repository Structure

```text
saucedemo-qa-portfolio/
│
├── manual-testing/
│   ├── test-cases/
│   ├── bug-reports/
│   └── evidence/
│
├── Automation-testing/
│   ├── automation-evidence/
│   │   ├── Cross-browser/
│   │   └── POM/
│   ├── cross-browser-test-execution-report.md
│   └── pom-implementation-report.md
│
├── Pages/
│   ├── LoginPage.js
│   ├── ProductPage.js
│   ├── CartPage.js
│   └── CheckoutPage.js
│
├── tests/
│   ├── login.spec.js
│   ├── products.spec.js
│   ├── cart.spec.js
│   └── checkout.spec.js
│
├── playwright.config.js
├── package.json
├── package-lock.json
├── .gitignore
└── README.md
```

## 10. Installation and Test Execution

### Prerequisites

- Node.js
- npm
- Git

### Install Dependencies

```bash
npm install
```

### Install Playwright Browsers

```bash
npx playwright install
```

### Execute All Automated Tests

```bash
npx playwright test
```

### Execute Full Regression Suite Sequentially

```bash
npx playwright test --workers=1
```

### Execute Tests in Chromium

```bash
npx playwright test --project=chromium
```

### Execute Tests in Firefox

```bash
npx playwright test --project=firefox
```

### Execute Tests in WebKit

```bash
npx playwright test --project=webkit
```

### Execute Tests in Headed Mode

```bash
npx playwright test --headed
```

### Execute an Individual Test Module

```bash
npx playwright test login.spec.js
```

### View HTML Test Report

```bash
npx playwright show-report
```

## 11. Project Documentation

- [Cross-Browser Test Execution Report](Automation-testing/cross-browser-test-execution-report.md)
- [Page Object Model Implementation Report](Automation-testing/pom-implementation-report.md)

The repository also contains manual test cases, defect reports and supporting testing evidence.

## 12. Project Progress

### Completed

- [x] Project setup and repository organization
- [x] Manual testing activities
- [x] Test scenario and test case design
- [x] Test execution and documentation
- [x] Defect reporting practice
- [x] Playwright automation framework setup
- [x] Login module automation
- [x] Product module automation
- [x] Shopping cart module automation
- [x] Checkout module automation
- [x] Cross-browser testing
- [x] Regression testing
- [x] Page Object Model implementation
- [x] Full POM regression testing — 45/45 passed
- [x] POM implementation documentation

### Upcoming Improvements

- [ ] Data-Driven Testing (DDT)
- [ ] External test data management
- [ ] Custom Playwright fixtures
- [ ] Advanced Playwright configuration
- [ ] Smoke and regression test organization
- [ ] CI/CD integration using GitHub Actions
- [ ] Final portfolio documentation

## 13. Skills Demonstrated

- Manual Software Testing
- Test Scenario and Test Case Design
- Functional Testing
- Positive and Negative Testing
- Defect Reporting
- End-to-End Testing
- Playwright Automation
- JavaScript Programming
- Page Object Model
- Cross-Browser Testing
- Regression Testing
- Root Cause Analysis
- Git and GitHub
- Technical Documentation

---


## Advanced Playwright Features

- Custom reusable fixtures
- Test isolation
- Parallel test execution
- Cross-browser stability testing
- Trace Viewer debugging
- Smoke and regression test suites
- Environment-based URL configuration

## Test Execution Commands

### Smoke Testing

npx playwright test --grep "@smoke"

### Regression Testing

npx playwright test --grep "@regression"

### Parallel Execution

npx playwright test --workers=4

### View HTML Report

npx playwright show-report

## Advanced Automation Documentation

- [Advanced Playwright Implementation Report](Automation-testing/advanced-playwright-report.md)



## Continuous Integration — GitHub Actions

The automation framework is integrated with GitHub Actions
to automatically execute tests on pushes and pull requests
targeting the main branch.

### CI Features

- Automated smoke and regression testing
- Ubuntu-based GitHub-hosted runner
- Node.js environment configuration
- Cross-browser testing
- Environment-based URL configuration
- Separate HTML report artifacts
- Failure investigation and debugging
- Dynamic CI status badge

### CI Execution Results

| Test Suite | Executions | Passed | Pass Rate |
|---|---:|---:|---:|
| Smoke | 12 | 12 | 100% |
| Regression | 45 | 45 | 100% |

### CI Documentation
## Automation Testing Documentation

- [Cross-Browser Testing Report](Automation-testing/cross-browser-test-execution-report.md)
- [POM Implementation Report](Automation-testing/pom-implementation-report.md)
- [DDT Implementation Report](Automation-testing/ddt-implementation-report.md)
- [Advanced Playwright Report](Automation-testing/advanced-playwright-report.md)
- [CI Implementation Report](Automation-testing/ci-implementation-report.md)


*This project is developed for learning and demonstrating practical Software Quality Assurance skills for QA internship opportunities.*

[![SauceDemo QA CI](https://github.com/nanayakkararajuni/Saucedemo-QA-testing/actions/workflows/playwright.yml/badge.svg)](https://github.com/nanayakkararajuni/Saucedemo-QA-testing/actions/workflows/playwright.yml)
