package com.homework.e2e.pages;

import org.openqa.selenium.By;
import org.openqa.selenium.WebDriver;
import org.openqa.selenium.WebElement;
import org.openqa.selenium.support.ui.ExpectedConditions;

public class LoginPage extends BasePage {
    private static final By SIGN_IN_HEADING = By.cssSelector("app-login-dialog h1");
    private static final By USERNAME_INPUT = By.id("login-username");
    private static final By PASSWORD_INPUT = By.id("login-password");
    private static final By SUBMIT_BUTTON = By.cssSelector("button[type='submit']");

    public LoginPage(WebDriver driver) {
        super(driver);
    }

    public void expectLoaded() {
        wait.until(ExpectedConditions.textToBePresentInElementLocated(SIGN_IN_HEADING, "Sign in"));
    }

    public void login(String username, String password) {
        WebElement userField = wait.until(ExpectedConditions.visibilityOfElementLocated(USERNAME_INPUT));
        userField.clear();
        userField.sendKeys(username);

        WebElement passwordField = wait.until(ExpectedConditions.visibilityOfElementLocated(PASSWORD_INPUT));
        passwordField.clear();
        passwordField.sendKeys(password);

        wait.until(ExpectedConditions.elementToBeClickable(SUBMIT_BUTTON)).click();
    }
}
