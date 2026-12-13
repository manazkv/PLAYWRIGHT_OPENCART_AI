import { Page, Locator } from "@playwright/test";

export class SearchPage {
  private readonly page: Page;

  // Locators
  private readonly heading: Locator;
  private readonly productResults: Locator;

  constructor(page: Page) {
    this.page = page;
    this.heading = page.getByRole("heading", { name: /Search -/ });
    this.productResults = page.locator("#content");
  }

  /** Verifies that the search results page is displayed. */
  async isSearchPageExists(): Promise<boolean> {
    return await this.heading.isVisible();
  }

  /** Verifies whether a product name appears in the search results. */
  async isProductVisible(productName: string): Promise<boolean> {
    return await this.productResults.getByText(productName, { exact: true }).first().isVisible();
  }

  /** Opens a product from the search result list. */
  async openProduct(productName: string): Promise<void> {
    await this.productResults.getByText(productName, { exact: true }).first().click();
  }
}
