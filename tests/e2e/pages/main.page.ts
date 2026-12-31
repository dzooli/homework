import { BasePage } from "./base.page";
import type { Locator } from "@playwright/test";

export class MainPage extends BasePage {
  readonly successMessage: Locator = this.page.getByRole("heading", {
    name: "Login successful!",
  });
}
