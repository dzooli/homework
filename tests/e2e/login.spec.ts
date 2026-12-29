import { test, expect } from "./fixtures";


const testData = {
  validTestUser: "testuser",
  invalidTestUser: "invaliduser"
}

function generatePassword(valid: boolean): string {
  if (valid) {
    return Array.from({ length: 8 }, () => Math.floor(Math.random() * 10)).join("");
  }
  return Array.from({ length: 8 }, () => String.fromCharCode(Math.floor(Math.random() * 26) + 97)).join(""); // use letters
}

test.describe("Login", { tag: "@login" }, () => {

  test.beforeEach(async ({ welcomePage }) => {
    await welcomePage.goHome();
    await welcomePage.expectLoaded();
  });

  test("successful login @positive", async ({ welcomePage, loginPage, mainPage }) => {
    await welcomePage.loginButton.click();
    await loginPage.expectLoaded();
    await loginPage.login(testData.validTestUser, generatePassword(true));
    await expect(mainPage.successMessage).toBeVisible();
  });

  test("invalid login @negative", async ({ welcomePage, loginPage }) => {
    await welcomePage.loginButton.click();
    await loginPage.expectLoaded();
    await loginPage.login(testData.validTestUser, generatePassword(false));
    await expect(loginPage.failureMessage).toBeVisible();
  });

});

