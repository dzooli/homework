import { BasePage } from "./base.page";
import { Page, Locator } from "@playwright/test";

export class MainPage extends BasePage {

    constructor(page: Page) {
        super(page);
    }

    get successMessage(): Locator {
        return this.page.getByRole("heading", { name: "Login successful!" });
    }

}
