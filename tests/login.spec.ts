import { expect } from '@playwright/test';
import { test } from './fixtures';
import { randomInt } from 'node:crypto';

const testData = {
  validTestUser: 'testuser',
  invalidTestUser: 'invaliduser'
}

function generatePassword(valid: boolean): string {
  if (valid) {
    return Array.from({ length: 8 }, () => Math.floor(Math.random() * 10)).join('');
  }
  return Array.from({ length: 8 }, () => String.fromCharCode(randomInt(40) + 40)).join('');
}

test.describe("Login", () => {

  test.beforeEach(async ({ welcomePage }) => {
    await welcomePage.goHome();
    await welcomePage.expectLoaded();
  });

  test('successful login', async ({ welcomePage, loginPage, mainPage }) => {
    await welcomePage.loginButton.click();
    await loginPage.expectLoaded();
    await loginPage.login(testData.validTestUser, generatePassword(true));
    await expect(mainPage.successMessage).toBeVisible();
  });

  test('invalid login', async ({ welcomePage, loginPage, mainPage }) => {
    await welcomePage.loginButton.click();
    await loginPage.expectLoaded();
    await loginPage.login(testData.validTestUser, generatePassword(false));
    await expect(loginPage.failureMessage).toBeVisible();
  });

});

