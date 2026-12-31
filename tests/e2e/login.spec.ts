import { test, expect } from "./fixtures";

const testData = {
    validTestUser: "testuser",
    invalidTestUser: "invaliduser",
};

function generateValidPassword(): string {
    return Array.from({ length: 8 }, () => Math.floor(Math.random() * 10)).join("");
}

function generateInvalidPassword(): string {
    return Array.from({ length: 8 }, () => String.fromCharCode(Math.floor(Math.random() * 26) + 97)).join(""); // use letters
}

test.describe("Login", { tag: "@login" }, () => {
    test.beforeEach(async ({ welcomePage, loginPage }) => {
        await welcomePage.open();
        await welcomePage.expectLoaded();
        await welcomePage.openLogin();
        await loginPage.expectLoaded();
    });

    test("successful login @positive", async ({ loginPage, mainPage }) => {
        await loginPage.login(testData.validTestUser, generateValidPassword());
        await expect(mainPage.successMessage).toBeVisible();
    });

    test("invalid login @negative", async ({ loginPage }) => {
        await loginPage.login(testData.validTestUser, generateInvalidPassword());
        await expect(loginPage.failureMessage).toBeVisible();
    });
});
