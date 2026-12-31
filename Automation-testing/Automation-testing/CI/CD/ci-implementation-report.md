# Continuous Integration Implementation Report

## 1. Project Information

| Item | Details |
|---|---|
| Project | SauceDemo QA Testing Portfolio |
| Automation tool | Playwright |
| Programming language | JavaScript |
| CI platform | GitHub Actions |
| Workflow | SauceDemo QA CI |
| Workflow file | `.github/workflows/playwright.yml` |
| Runner | Ubuntu Linux (`ubuntu-latest`) |
| Node.js version | 22 (configured major version) |
| Browsers | Chromium, Firefox, WebKit |

## 2. Objective

The objective was to integrate the existing Playwright automation framework with GitHub Actions to enable repeatable, automated testing of committed changes in an independent execution environment.

The implementation provides early feedback, verifies critical functionality before comprehensive regression testing, and preserves test reports for investigation.

## 3. CI Workflow Architecture

```mermaid
flowchart TD
    A[Push, pull request or manual trigger] --> B[Ubuntu runner]
    B --> C[Checkout repository]
    C --> D[Set up Node.js 22]
    D --> E[Install dependencies with npm ci]
    E --> F[Install Playwright browsers and system dependencies]
    F --> G[Run smoke tests]
    G --> H[Upload available smoke report]
    H --> I{Smoke and prior steps successful?}
    I -->|Yes| J[Run full regression tests]
    J --> K[Upload available regression report]
    I -->|No| L[Skip regression and investigate]
```

The workflow uploads available reports after test failures as long as the run has not been cancelled. Regression testing proceeds only when preceding steps succeed.

## 4. Workflow Triggers

| Trigger | Purpose |
|---|---|
| Push to `main` | Verify committed changes |
| Pull request targeting `main` | Verify proposed changes |
| `workflow_dispatch` | Allow manual workflow execution |

## 5. Environment Configuration

The workflow uses a GitHub-hosted Ubuntu runner. Project dependencies are installed using `npm ci` and the committed lock file. Playwright browsers and operating system dependencies are installed using `npx playwright install --with-deps`.

The application URL is supplied through the workflow environment:

```yaml
env:
  BASE_URL: https://www.saucedemo.com/
```

Local execution uses `.env`, while CI supplies the environment variable directly. Both use the same Playwright `baseURL` configuration. The public demo URL does not require a GitHub secret.

The test suites are configured to execute with one worker initially to prioritize stability.

## 6. Automated Test Execution

### Smoke Testing

```bash
npx playwright test --grep "@smoke" --workers=1
```

The smoke suite verifies successful login, product visibility, adding a product to the cart and successful checkout.

### Regression Testing

```bash
npx playwright test --grep "@regression" --workers=1
```

The regression suite covers all 15 unique automated test cases, including positive and negative scenarios across Login, Products, Cart and Checkout.

## 7. CI Test Results

| Suite | Unique test cases | Browser executions | Passed | Pass rate |
|---|---:|---:|---:|---:|
| Smoke | 4 | 12 | 12 | 100% |
| Regression | 15 | 45 | 45 | 100% |
| Combined executions | 15 distinct | 57 | 57 | 100% |

Results are based on the successful CI execution reported during implementation. The 12 smoke executions are repeated within the full regression suite; therefore, 57 executions do not represent 57 unique test cases. Counts exclude any additional retry attempts. Exact workflow duration and retry/flaky counts were not recorded in this report.

## 8. CI Failure Investigation and Resolution

### Issue: Case-sensitive module import

**Observed error:** `Cannot find module '../Pages/CheckoutPage.js'`

**Affected file:** `fixtures/fixtures.js`, line 9.

**Affected modules:** Login, Products, Cart and Checkout.

### Root cause

The shared fixture file referenced `CheckoutPage.js`, whereas the actual filename was `CheckOutPage.js`. The local Windows environment tolerated the difference in filename casing, but the Ubuntu runner required an exact match. The shared import failed during test discovery, preventing all four modules from loading.

### Corrective action

Before:

```javascript
import { CheckoutPage } from '../Pages/CheckoutPage.js';
```

After:

```javascript
import { CheckoutPage } from '../Pages/CheckOutPage.js';
```

The corrected code was used in a subsequent CI execution, and both smoke and regression suites passed as reported.

### Lessons learned

- Local success does not guarantee success in a different operating system environment.
- Import paths must match the case of filenames tracked by Git.
- A shared dependency can prevent multiple test modules from loading.
- Re-running an old workflow uses its original commit; a corrected commit must be tested in a new workflow run.
- This was an automation framework defect, not a SauceDemo application defect.

## 9. Report Artifacts

The workflow configures separate HTML output directories to prevent one suite from overwriting the other.

| Artifact | Report directory | Configured retention |
|---|---|---|
| `smoke-test-report` | `playwright-report-smoke/` | 30 days |
| `regression-test-report` | `playwright-report-regression/` | 30 days |

Reports can be downloaded from the workflow run summary in GitHub Actions. Available screenshots, videos and traces attached to reports support failure investigation.

## 10. CI Status Badge

A dynamic GitHub Actions status badge is included in the README to display the workflow status for the `main` branch. The badge links to the workflow execution history and updates automatically based on GitHub Actions results.

## 11. Testing Evidence

The following evidence paths follow the planned portfolio folder structure. Verify that the corresponding screenshots exist before publishing this report.

### CI case-sensitivity failure

![CI case-sensitivity failure](automation-evidence/CI-CD/CI-Case-Sensitivity-Failure.png)

### Successful workflow

![Successful CI workflow](automation-evidence/CI-CD/CI-Successful-Workflow.png)

### Smoke test results

![CI smoke test results](automation-evidence/CI-CD/CI-Smoke-Test-Results.png)

### Regression test results

![CI regression test results](automation-evidence/CI-CD/CI-Regression-Test-Results.png)

### Uploaded artifacts

![CI uploaded artifacts](automation-evidence/CI-CD/CI-Uploaded-Artifacts.png)

## 12. Conclusion

The SauceDemo automation framework was successfully integrated with GitHub Actions. The pipeline supports automated smoke and regression testing, environment-based configuration and separate test report artifacts.

The successful CI run demonstrates that the test framework can execute independently of the local Windows development environment. The filename case-sensitivity issue also provided practical experience in CI failure investigation and cross-platform compatibility.

This implementation focuses on Continuous Integration. It does not deploy SauceDemo because the application is an externally hosted demonstration website.
