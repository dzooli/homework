# Selenium + JUnit 5 E2E Test Suite

[← Back to Project README](../../README.md)

Basic Maven-based Selenium 4 + JUnit 5 test suite verifying successful login against the Angular frontend.

## Prerequisites

- **JDK 21** (`JAVA_HOME` must point to a JDK with `javac`, e.g. `C:\Program Files\Zulu\zulu-21`, not a JRE).
- **Apache Maven 3.9+** (e.g. `D:\projects\bin\apache-maven-3.9.12`).
- **Node.js / npm** (for starting the Angular frontend).

## Automated Chromium

- **Chromium + ChromeDriver:** `ChromeOptions.setBrowserVersion("stable")` uses Selenium 4's built-in **Selenium Manager** to automatically download and cache the official Chrome for Testing (Chromium) binary and matching `chromedriver` in `~/.cache/selenium`.

## Running Tests

First, start the Angular frontend dev server in a separate terminal:

```bash
npm --prefix frontend run start
```

Then run the tests from the repository root (headless by default):

```bash
JAVA_HOME="/c/Program Files/Zulu/zulu-21" /d/projects/bin/apache-maven-3.9.12/bin/mvn -f tests/selenium/pom.xml test
```

Run with a visible browser window:

```bash
JAVA_HOME="/c/Program Files/Zulu/zulu-21" /d/projects/bin/apache-maven-3.9.12/bin/mvn -f tests/selenium/pom.xml test -Dheadless=false
```

## Reports

Running `mvn -f tests/selenium/pom.xml test` generates:

- **JUnit XML:** `tests/selenium/target/surefire-reports/TEST-*.xml`
- **HTML Report:** `tests/selenium/target/reports/surefire.html`

If a test fails and you still want to generate the HTML report from the XML results, run:

```bash
JAVA_HOME="/c/Program Files/Zulu/zulu-21" /d/projects/bin/apache-maven-3.9.12/bin/mvn -f tests/selenium/pom.xml surefire-report:report-only
```
