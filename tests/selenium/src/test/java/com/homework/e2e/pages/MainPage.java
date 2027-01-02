package com.homework.e2e.pages;

import org.openqa.selenium.By;
import org.openqa.selenium.WebDriver;
import org.openqa.selenium.support.ui.ExpectedConditions;

public class MainPage extends BasePage {
    private static final By SUCCESS_HEADING = By.cssSelector("[role='status'] h1");

    public MainPage(WebDriver driver) {
        super(driver);
    }

    public boolean isSuccessMessageVisible() {
        return Boolean.TRUE.equals(
                wait.until(ExpectedConditions.textToBePresentInElementLocated(SUCCESS_HEADING, "Login successful!")));
    }
}
