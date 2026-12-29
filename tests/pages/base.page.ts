import { Page } from '@playwright/test';


export class BasePage {
    protected readonly path: string = '/';

    constructor(protected readonly page: Page) {
        this.page = page;
    }

    async goHome() {
        await this.page.goto(this.path);
    }
}
