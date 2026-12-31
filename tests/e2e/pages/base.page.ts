import type { Page } from "@playwright/test";

export class BasePage {
  protected readonly path: string = "/";

  constructor(protected readonly page: Page) {}

  async open(): Promise<void> {
    await this.page.goto(this.path);
  }
}
