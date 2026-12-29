import { Locator, Page, expect } from '@playwright/test';
import { BasePage } from './base.page';


export class WelcomePage extends BasePage {

    constructor(page: Page) {
        super(page);
    }

    get loginButton() {
        return this.page.getByRole("button", { name: /^.*[L|l]og [I|i]n.*/ }).first();
    }

    get welcomeText() {
        return this.page.getByRole("heading", { level: 1, name: "Welcome" });
    }

    async expectLoaded(): Promise<void> {
        await expect(this.welcomeText).toBeAttached();
    }

}
