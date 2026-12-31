import { BasePage } from "./base.page";
import { expect, Page, Locator } from "@playwright/test";


export class LoginPage extends BasePage {

    constructor(page: Page) {
        super(page);
    }

    get signInText(): Locator {
        return this.page.getByRole("heading", { name: /sign in/i });
    }

    get usernameInput(): Locator {
        return this.page.getByRole("textbox", { name: "Username" });
    }

    get passwordInput(): Locator {
        return this.page.getByRole("textbox", { name: "Password" });
    }

    get loginButton(): Locator {
        return this.page.getByRole("button", { name: /log in/i }).last();
    }

    get failureMessage(): Locator {
        return this.page.getByRole("alert").filter({ has: this.page.getByText(/login failed/i) });
    }

    async expectLoaded(): Promise<void> {
        await expect(this.signInText).toBeAttached();
    }

    async login(username: string, password: string): Promise<void> {
        await this.usernameInput.click();
        await this.usernameInput.fill(username);
        await this.passwordInput.click();
        await this.passwordInput.fill(password);
        await this.loginButton.click();
    }

}
