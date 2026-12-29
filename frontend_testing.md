# Frontend Testing Setup And Execution

To execute frontend UI tests, we need to use Playwright with TypeScript as a modern testing framework. The tests are running against a sample Angular application in `frontend` directory.

## Setup

Test cases should be placed in `tests` directory. You need to execute the following steps before running the tests.

### Frontend setup

> NOTE: To avoid compatibility issues **at least Node.js version 24.15.0** is required. Using _nvm_ (Node.js Version Manager) is a good choice to set up the necessary version.

To install the necessary packages for the frontend, run the following command in the project root.

```bash
npm --prefix frontend ci
```

### Playwright setup

#### Initial

Once, to initialise the Playwright framework, in the root directory of the project execute:

```bash
npm init playwright@latest

# Then select TypeScript, install browsers and create GitHub Actions options.
```

#### Setting up existing clone

One needs to install the packages and the Playwright-specific browsers to execute the test cases in order. Use the following commands when the site is already under development and no initialisation is needed:

```bash
npm ci
npx playwright install chromium
```

### Test execution configuration

See [playwright.config.ts](playwright.config.ts)

### Test case development

- Tests are in the `tests` directory.
- Use fixtures.
- Use Page Object Models (POM). Place them into `pages` directory under `tests`.
- Use Component Object Models where applicable. Place them into `components` directory under `tests`.
- Use smart locators.
- For simplicity, test only with Chrome/Chromium.

#### Existing test suite

**Test suite files:**
- [tests/fixtures.ts](tests/fixtures.ts) – Custom Playwright fixtures for page objects (`welcomePage`, `loginPage`, `mainPage`).
- [tests/pages/base.page.ts](tests/pages/base.page.ts) – Base page object with shared navigation (`goHome`).
- [tests/pages/welcome.page.ts](tests/pages/welcome.page.ts) – Welcome page object.
- [tests/pages/login.page.ts](tests/pages/login.page.ts) – Login page object (form locators and `login` action).
- [tests/pages/main.page.ts](tests/pages/main.page.ts) – Main (post-login) page object.
- [tests/login.spec.ts](tests/login.spec.ts) – End-to-end login test suite.

**Test cases ([tests/login.spec.ts](tests/login.spec.ts)):**
1. **`successful login`** – Logs in with a valid user and random 8-digit password; verifies `"Login successful!"` is visible.
2. **`invalid login`** – Logs in with a valid user and invalid random password; verifies the `"Login failed"` alert is visible.

## Test execution

Playwright starts the frontend server upon startup by itself, so you only need to run the following command to run end-to-end test suite:

```bash
npx playwright test 

# Optionally:
npm run test-e2e
```

## Reporting

Playwright is configured to generate JUnit XML, HTML and simple text reports. The relevant files are:

- JUnit XML: [results.xml](results.xml)
- HTML: [playwright-report/index.html](playwright-report/index.html)
