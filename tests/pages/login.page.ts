import { BasePage } from './base.page';
import { expect, Page } from '@playwright/test';


export class LoginPage extends BasePage {

    constructor(page: Page) {
        super(page);
    }

    get signInText() {
        return this.page.getByRole("heading", { name: /^.*[S|s]ign [I|i]n.*$/ });
    }

    async expectLoaded(): Promise<void> {
        await expect(this.signInText).toBeAttached();
    }

}
