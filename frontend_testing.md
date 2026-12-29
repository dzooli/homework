# Frontend Testing Setup And Execution

To execute frontend UI tests, we need to use Playwright with Typescript as a modern testing framework.

## Setup

Test cases should be placed in `tests` directory. You need to execute the following steps before running the tests.

### Playwright setup

In the root directory of the project execute

```bash
npm init playwright@latest

# Then select Typescript, install browsers and create Github actions options.
```

### Test execution configuration

TBD.

### Test case development

- Tests are in the `tests` directory.
- Use fixtures.
- Use Page Objects Models (POM). Place them into `pages` directory under `tests`.
- Use Component Object Models where applicable. Place them into `components` directory under `tests`
- Use smart locators.
- For simplicity, test only with Chrome|Chromium.
