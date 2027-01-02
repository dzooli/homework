package com.homework.e2e;

import static org.junit.jupiter.api.Assertions.assertTrue;

import com.homework.e2e.pages.LoginPage;
import com.homework.e2e.pages.MainPage;
import com.homework.e2e.pages.WelcomePage;
import java.security.SecureRandom;
import org.junit.jupiter.api.AfterEach;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Tag;
import org.junit.jupiter.api.Test;
import org.openqa.selenium.WebDriver;
import org.openqa.selenium.chrome.ChromeDriver;
import org.openqa.selenium.chrome.ChromeOptions;

@Tag("login")
class LoginTest {
    private static final String BASE_URL = System.getProperty("baseUrl", "http://localhost:4200");
    private static final boolean HEADLESS = Boolean.parseBoolean(System.getProperty("headless", "true"));
    private static final String VALID_TEST_USER = "testuser";

    private WebDriver driver;
    private WelcomePage welcomePage;
    private LoginPage loginPage;
    private MainPage mainPage;

    @BeforeEach
    void setUp() {
        ChromeOptions options = new ChromeOptions();
        options.setBrowserVersion("stable");
        if (HEADLESS) {
            options.addArguments("--headless=new", "--window-size=1280,800", "--disable-gpu", "--no-sandbox");
        }

        driver = new ChromeDriver(options);
        welcomePage = new WelcomePage(driver);
        loginPage = new LoginPage(driver);
        mainPage = new MainPage(driver);

        welcomePage.open(BASE_URL);
        welcomePage.expectLoaded();
        welcomePage.openLogin();
        loginPage.expectLoaded();
    }

    @AfterEach
    void tearDown() {
        if (driver != null) {
            driver.quit();
        }
    }

    @Test
    @Tag("positive")
    void successfulLogin() {
        loginPage.login(VALID_TEST_USER, generateValidPassword());
        assertTrue(mainPage.isSuccessMessageVisible(), "Expected 'Login successful!' heading to be visible");
    }

    private static String generateValidPassword() {
        SecureRandom random = new SecureRandom();
        StringBuilder password = new StringBuilder(8);
        for (int i = 0; i < 8; i++) {
            password.append(random.nextInt(10));
        }
        return password.toString();
    }
}
