package com.homework.e2e.pages;

import org.openqa.selenium.By;
import org.openqa.selenium.WebDriver;
import org.openqa.selenium.support.ui.ExpectedConditions;

public class WelcomePage extends BasePage {
    private static final By WELCOME_HEADING = By.cssSelector("main h1");
    private static final By LOGIN_BUTTON = By.cssSelector("main button");

    public WelcomePage(WebDriver driver) {
        super(driver);
    }

    public void expectLoaded() {
        wait.until(ExpectedConditions.textToBePresentInElementLocated(WELCOME_HEADING, "Welcome"));
    }

    public void openLogin() {
        wait.until(ExpectedConditions.elementToBeClickable(LOGIN_BUTTON)).click();
    }
}
