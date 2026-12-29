import { Locator, Page, expect } from '@playwright/test';
import { BasePage } from './base.page';


export class WelcomePage extends BasePage {

    constructor(page: Page) {
        super(page);
    }

    get loginButton(): Locator {
        return this.page.getByRole("button", { name: /log in/i }).first();
    }

    get welcomeText(): Locator {
        return this.page.getByRole("heading", { level: 1, name: "Welcome" });
    }

    async expectLoaded(): Promise<void> {
        await expect(this.welcomeText).toBeAttached();
    }

}
