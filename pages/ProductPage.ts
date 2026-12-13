import { Page, Locator } from "@playwright/test";

export class ProductPage {
  private readonly page: Page;

  // Locators
  private readonly heading: Locator;
  private readonly quantityInput: Locator;
  private readonly addToCartButton: Locator;
  private readonly successAlert: Locator;
  private readonly priceHeading: Locator;

  constructor(page: Page) {
    this.page = page;
    this.heading = page.getByRole("heading", { level: 1 });
    this.quantityInput = page.locator("#input-quantity");
    this.addToCartButton = page.getByRole("button", { name: "Add to Cart" });
    this.successAlert = page.getByText(/Success: You have added/);
    this.priceHeading = page.getByRole("heading", { name: "$602.00" });
  }

  /** Verifies the product details page and expected product name. */
  async isProductPageExists(productName: string): Promise<boolean> {
    await this.heading.waitFor({ state: "visible", timeout: 10000 }).catch(() => undefined);
    const headingText = await this.heading.textContent();
    return headingText?.trim() === productName;
  }

  /** Sets the quantity and adds the product to the cart. */
  async addToCart(quantity: string): Promise<void> {
    await this.quantityInput.fill(quantity);
    await this.addToCartButton.click();
  }

  /** Verifies the product-added confirmation. */
  async isSuccessMessageVisible(): Promise<boolean> {
    await this.successAlert.waitFor({ state: "visible", timeout: 5000 }).catch(() => undefined);
    return await this.successAlert.isVisible();
  }

  /** Verifies the product price shown on the details page. */
  async isPriceVisible(price: string): Promise<boolean> {
    return await this.page.getByRole("heading", { name: price }).isVisible();
  }
}
