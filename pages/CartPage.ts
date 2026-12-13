import { Page, Locator } from "@playwright/test";

export class CartPage {
  private readonly page: Page;

  // Locators
  private readonly heading: Locator;
  private readonly cartTable: Locator;

  constructor(page: Page) {
    this.page = page;
    this.heading = page.getByRole("heading", { name: /Shopping Cart/ });
    this.cartTable = page.getByRole("table");
  }

  /** Verifies that the shopping cart page is displayed. */
  async isCartPageExists(): Promise<boolean> {
    return await this.heading.isVisible();
  }

  /** Verifies the product, quantity, unit price, and cart total. */
  async getCartRow(productName: string): Promise<{ quantity: string; unitPrice: string; total: string } | null> {
    const row = this.cartTable.getByRole("row").filter({ hasText: productName });
    if (!(await row.isVisible())) {
      return null;
    }
    const quantity = await row.locator("input").first().inputValue();
    const cellTexts = await row.getByRole("cell").allTextContents();
    const prices = cellTexts
      .map((text) => text.trim())
      .filter((text) => /^\$[\d,.]+$/.test(text));
    return {
      quantity,
      unitPrice: prices[0] ?? "",
      total: prices[1] ?? "",
    };
  }

  /** Verifies the cart summary total. */
  async isCartTotalVisible(total: string): Promise<boolean> {
    const totalRow = this.cartTable.getByRole("row").filter({ hasText: "Total" }).last();
    return (await totalRow.textContent())?.includes(total) ?? false;
  }
}
