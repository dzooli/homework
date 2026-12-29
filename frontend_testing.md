# Frontend Testing Setup And Execution

To execute frontend UI tests, we need to use Playwright with Typescript as a modern testing framework. The tests are running against a sample Angular application in `frontend` directory.

## Setup

Test cases should be placed in `tests` directory. You need to execute the following steps before running the tests.

### Frontend setup

> NOTE: To avoid compatibility issues **at least Node.js version 24.15.0** is required. Using _nvm_ (Node.js Version Manager) is a good choiche to setup the necessary version.

To install the necessary packages for the frontend, run the following command in the project root.

```bash
npm --prefix frontend ci
```

### Playwright setup

Once, to initialise the Playwright framework, in the root directory of the project execute:

```bash
npm init playwright@latest

# Then select Typescript, install browsers and create Github actions options.
```

### Test execution configuration

See [playwright.config.ts](playwright.config.ts)

### Test case development

- Tests are in the `tests` directory.
- Use fixtures.
- Use Page Objects Models (POM). Place them into `pages` directory under `tests`.
- Use Component Object Models where applicable. Place them into `components` directory under `tests`
- Use smart locators.
- For simplicity, test only with Chrome|Chromium.

## Test execution

Playwright starts the frontend server upon startup by itself, so you only need to run the follwing command to run end-2-end test suite:

```bash
npx playwright test
```

## Reporting

Playwright is configured to generate JUnit XML, HTML and simple text reports. The relevant files are:

- JUnit XML: [results.xml](results.xml)
- HTML: [playwright-report/index.html](playwright-report/index.html)
