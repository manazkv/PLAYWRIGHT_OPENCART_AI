import { Page, Locator } from "@playwright/test";

export class HomePage {
  private readonly page: Page;

  // Locators
  private readonly myAccountButton: Locator;
  private readonly registerLink: Locator;
  private readonly loginLink: Locator;
  private readonly logoutLink: Locator;
  private readonly searchInput: Locator;
  private readonly searchButton: Locator;
  private readonly shoppingCartLink: Locator;

  constructor(page: Page) {
    this.page = page;

    // Initialize locators with accessible roles and page structure
    this.myAccountButton = page
      .getByRole("button", { name: "My Account", exact: true })
      .or(page.getByRole("link", { name: "My Account", exact: true }));
    this.registerLink = page.getByRole("link", { name: "Register", exact: true }).first();
    this.loginLink = page.getByRole("link", { name: "Login", exact: true }).first();
    this.logoutLink = page.getByRole("link", { name: "Logout", exact: true }).first();
    this.searchInput = page.getByRole("textbox", { name: "Search" });
    this.searchButton = page.locator("#search button").first();
    this.shoppingCartLink = page.getByRole("link", { name: /Shopping Cart/ }).first();
  }

  /** Opens the registration page. */
  async openRegister(): Promise<void> {
    await this.myAccountButton.click();
    await this.registerLink.click();
  }

  /** Opens the login page. */
  async openLogin(): Promise<void> {
    await this.myAccountButton.click();
    await this.loginLink.click();
  }

  /** Searches for a product. */
  async searchProduct(productName: string): Promise<void> {
    await this.searchInput.fill(productName);
    await this.searchInput.press("Enter");
  }

  /** Opens the shopping cart. */
  async openShoppingCart(): Promise<void> {
    await this.shoppingCartLink.click();
  }

  /** Returns whether an authenticated-only logout option is visible. */
  async isLogoutOptionVisible(): Promise<boolean> {
    await this.myAccountButton.click();
    return await this.logoutLink.isVisible();
  }

  /** Logs out from the authenticated account menu. */
  async logout(): Promise<void> {
    await this.myAccountButton.click();
    await this.logoutLink.click();
  }
}
