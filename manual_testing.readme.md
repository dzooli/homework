# Manual testing of the "Add to Shopping List" feature

[← Back to Project README](README.md)

## Overview

The test cases below are defined to test the webshop of our company using manual testing methodologies. Four test cases are defined using human-readable feature files including scenario background (prerequisites) to enable further automation.

## Feature files

The feature files are located in the `features` directory. Feature files are written in Gherkin syntax and are used to define the test cases.

The feature files:

- [shopping-list.feature](features/shopping-list.feature)

### Tags

Tags are used in the feature file to categorize and filter scenarios for execution:

- `@shopping_cart` – Feature-level tag grouping shopping cart / shopping list tests.
- `@TESTPROJECT-1234` – Associated issue/ticket reference.
- `@TC-XXX` – Unique test case identifier matching the manual test case IDs below (`@TC-001`–`@TC-004`).
- `@nologin` – Scenario runs without user authentication.
- `@authenticated` – Scenario requires logging in with a registered test user.
- `@singleitem` – Scenario adds a single product.
- `@multiitem` – Scenario adds multiple products.
- `@positive` – Happy-path / positive test case.
- `@edge` – Edge / negative test case.
- `@network` – Scenario simulates network conditions (e.g., offline mode).

### Scenario background (pre-conditions)

- Before each test case execution one needs to open a **Chrome/Chromium** web browser and an InPrivate window and navigate to the webshop [URL](https://aldi.us/).
- After the browser is opened and the webshop is loaded the first thing to do is to answer the delivery option question. Select the **"Delivery"** option and confirm the selection by clicking the **"Confirm"** button.
- Start with a clean state (no products in the shopping list).

#### Test Cases

1. **Add a single product without login**

    ID: TC-001

    Steps:
    - Search for `"bananas"` in the search bar and wait for the results to load.
    - Click **"Add"** on the first item in the **"Results for ..."** section.
    - Click on the **"Shopping cart"** icon in the navigation bar.

    Expected Result(s):
    - The shopping list panel is opened.
    - The item is visible in the shopping list panel.
    - No other items are in the shopping list.

2. **Add a single product when logged in**

    ID: TC-002

    Additional Pre-conditions:
    - Login with a registered test user.

    Steps:
    - Search for `"bananas"` in the search bar and wait for the results to load.
    - Click **"Add"** on the first item in the **"Results for ..."** section.
    - Click on the **"Shopping cart"** icon in the navigation bar.

    Expected Result(s):
    - The shopping list panel is opened.
    - The item is visible in the shopping list panel.
    - No other items are in the shopping list.

3. **Add multiple products when logged in**

    ID: TC-003

    Additional Pre-conditions:
    - Login with a registered test user.

    Steps:
    - Search for `"butter"` in the search bar and wait for the results to load.
    - Click **"Add"** on the first item in the **"Results for ..."** section.
    - Click **"Add"** on the second item in the **"Results for ..."** section.
    - Click on the **"Shopping cart"** icon in the navigation bar.

    Expected Result(s):
    - The shopping list panel is opened.
    - The items are visible in the shopping list panel.
    - No other items are in the shopping list.

4. **Add a product during a simulated network failure (DevTools Offline)**

    ID: TC-004

    Steps:
    - Search for `"bananas"` in the search bar and wait for the results to load.
    - Open **Chrome/Chromium DevTools** (`F12` or `Ctrl+Shift+I` / `Cmd+Option+I`).
    - Navigate to the **Network** tab.
    - Click the throttling dropdown (labeled **"No throttling"** by default) and select **"Offline"**.
    - Click **"Add"** on the first item in the **"Results for ..."** section.
    - Click on the **"Shopping cart"** icon in the navigation bar.

    Expected Result(s):
    - An error message is displayed on the page with the exact text: `"Couldn't update your cart due to a technical issue. Please try again."`.
    - The shopping list panel is opened.
    - The text `"Loading your cart"` is visible on the panel.
