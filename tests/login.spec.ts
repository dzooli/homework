import { expect } from '@playwright/test';
import { test } from './fixtures';


test.describe("Login", () => {

  test.beforeEach(async ({ welcomePage }) => {
    await welcomePage.goHome();
    await welcomePage.expectLoaded();
  });

  test('has login button', async ({ welcomePage, loginPage }) => {
    await welcomePage.loginButton.click();
    await loginPage.expectLoaded();
  });

});

