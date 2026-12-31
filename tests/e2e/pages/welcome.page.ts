import { Locator, Page, expect } from "@playwright/test";
import { BasePage } from "./base.page";

export class WelcomePage extends BasePage {
  private readonly welcomeText: Locator = this.page.getByRole("heading", {
    level: 1,
    name: "Welcome",
  });
  readonly loginButton: Locator = this.page
    .getByRole("button", { name: /log in/i })
    .first();

  constructor(page: Page) {
    super(page);
  }

  async expectLoaded(): Promise<void> {
    await expect(this.welcomeText).toBeAttached();
  }
}
