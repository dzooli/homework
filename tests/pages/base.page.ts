import { Page } from "@playwright/test";


export class BasePage {
    protected readonly path: string = "/";

    constructor(protected readonly page: Page) {
    }

    async goHome() {
        await this.page.goto(this.path);
    }
}
