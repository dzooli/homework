import { BasePage } from "./base.page";
import { expect, Page, Locator } from "@playwright/test";

export class LoginPage extends BasePage {
  private readonly signInText: Locator = this.page.getByRole("heading", {
    name: /sign in/i,
  });
  private readonly usernameInput: Locator = this.page.getByRole("textbox", {
    name: "Username",
  });
  private readonly passwordInput: Locator = this.page.getByRole("textbox", {
    name: "Password",
  });
  private readonly loginButton: Locator = this.page
    .locator("form")
    .getByRole("button", { name: /log in/i })
    .last();
  readonly failureMessage: Locator = this.page
    .getByRole("alert")
    .filter({ hasText: /login failed/i });

  constructor(page: Page) {
    super(page);
  }

  async expectLoaded(): Promise<void> {
    await expect(this.signInText).toBeVisible();
  }

  async login(username: string, password: string): Promise<void> {
    await this.usernameInput.click();
    await this.usernameInput.fill(username);
    await this.passwordInput.click();
    await this.passwordInput.fill(password);
    await this.loginButton.click();
  }
}
