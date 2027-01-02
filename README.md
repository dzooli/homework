# Homework Project

This repository contains manual QA documentation, am example Gherkin BDD scenario, a bug report example/template, a sample Angular login frontend application, a sample Task Management REST API backend and the relevant test suites as defined in the project requirements.

## Related Documents

- Task 1
  - [Manual Testing Guidance](manual_testing.readme.md) — Manual test plan, tag conventions, scenario pre-conditions, and test cases (`TC-001`–`TC-004`) for the "Add to Shopping List" feature.
  - [Bug Report Template / Example](bug_report.md) — Structured bug report (`BUG-001 - No cart refresh after connection healing`) documenting environment, description, expected behavior, and steps to reproduce.
  - [Shopping List Feature File](features/shopping-list.feature) — Gherkin feature specification matching the manual test cases.
- Task 2
  - [Sample Frontend Application](frontend/README.md) — Minimalistic Angular 22 welcome and modal login app using Angular Material, Tailwind CSS v4, and Font Awesome.
  - [End-To-End Test Cases](tests/e2e/login.spec.ts)
  - [End-To-End Testing Documentation](tests/e2e/README.md)
- Task 3
  - [Sample Backend API](backend/README.md) — Lightweight TypeScript Task Management REST API built with Hono using RESTful HTTP status codes.
    - [Backend OpenAPI Specification](backend/openapi.yaml) — OpenAPI 3.1.0 YAML contract for the Task Management API endpoints and schemas.
    - [API Test Suite Documentation](tests/api/README.md) — Playwright API test setup, execution, and expected endpoint responses.
- Bonus Task 1
  - [Docker Integration](docker.readme.md) — Build a Playwright Docker image and run the end-to-end test suite with host-mounted reports.
- Bonus Task 2
  - [Selenium + JUnit 5 E2E Test Suite](tests/selenium/README.md) — Maven-based Selenium 4 and JUnit 5 login test suite with Chromium and JUnit XML/HTML reporting.
- Bonus Task 3
  - [CI Solutions](ci.readme.md) — Overview of Continuous Integration concepts, common CI tools, workflow triggers, and an example GitHub Actions Playwright workflow.

## Repository Structure

| Path                                                                   | Description                                                                                                                                                        |
| :--------------------------------------------------------------------- | :----------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [`features/`](features/)                                               | Gherkin `.feature` files defining BDD scenarios (contains [`shopping-list.feature`](features/shopping-list.feature)).                                              |
| [`frontend/`](frontend/)                                               | Sample Angular login web application (see [`frontend/README.md`](frontend/README.md)).                                                                             |
| [`backend/`](backend/)                                                 | Lightweight TypeScript Task Management REST API built with Hono (see [`backend/README.md`](backend/README.md) and [`backend/openapi.yaml`](backend/openapi.yaml)). |
| [`manual_testing.readme.md`](manual_testing.readme.md)                 | Manual testing guidance for the "Add to Shopping List" feature.                                                                                                    |
| [`bug_report.md`](bug_report.md)                                       | Bug report template/example (`BUG-001`).                                                                                                                           |
| [`.gitignore`](.gitignore)                                             | Repository-wide Git ignore rules for Node.js, Angular, IDEs/editors, and OS files.                                                                                 |
| [`README.md`](README.md)                                               | Root repository overview (this file).                                                                                                                              |
| [`tests/e2e/`](tests/e2e/)                                             | Playwright end-to-end login test suite, fixtures, and page objects (see [`tests/e2e/README.md`](tests/e2e/README.md)).                                             |
| [`tests/api/`](tests/api/)                                             | Playwright API test suite and documentation (see [`tests/api/README.md`](tests/api/README.md)).                                                                    |
| [`tests/selenium/`](tests/selenium/)                                   | Maven, JUnit 5, and Selenium 4 end-to-end login test suite (see [`tests/selenium/README.md`](tests/selenium/README.md)).                                          |
| [`playwright.config.ts`](playwright.config.ts)                         | Playwright configuration for E2E and API test projects and web servers.                                                                                            |
| [`package.json`](package.json)                                         | Root Playwright dependencies and test scripts (`test-e2e`, `test-api`).                                                                                            |
| [`.github/workflows/playwright.yml`](.github/workflows/playwright.yml) | GitHub Actions CI workflow for running Playwright tests and uploading reports.                                                                                     |
| [`ci.readme.md`](ci.readme.md)                                         | Overview of Continuous Integration concepts, common CI tools, and workflow triggers.                                                                               |

## Running the Sample Frontend Application

```bash
cd frontend
npm install
npm start
```

Navigate to `http://localhost:4200/`. For full details on features, validation rules, architecture, and scripts, see the [frontend README](frontend/README.md).

## Running the Sample Backend API

```bash
cd backend
npm install
npm start
```

The API server listens on `http://localhost:3000/`. For full details on the data model, RESTful status codes, request/response examples, and scripts, see the [backend README](backend/README.md).
