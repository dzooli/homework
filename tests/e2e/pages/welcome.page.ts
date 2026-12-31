import { type Locator, expect } from "@playwright/test";
import { type Locator, expect } from "@playwright/test";
import { BasePage } from "./base.page";

export class WelcomePage extends BasePage {
    private readonly welcomeText: Locator = this.page.getByRole("heading", {
        level: 1,
        name: "Welcome",
    });
    private readonly loginButton: Locator = this.page.getByRole("main").getByRole("button", { name: /log in/i });

    async expectLoaded(): Promise<void> {
        await expect(this.welcomeText).toBeVisible();
    }

    async openLogin(): Promise<void> {
        await this.loginButton.click();
    }
}
