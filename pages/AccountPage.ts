import { Page, Locator } from "@playwright/test";

export class AccountPage {
  private readonly page: Page;

  // Locators
  private readonly heading: Locator;
  private readonly logoutLink: Locator;
  private readonly logoutHeading: Locator;
  private readonly continueLink: Locator;

  constructor(page: Page) {
    this.page = page;
    this.heading = page
      .locator("#content")
      .getByRole("heading", { name: "My Account", exact: true });
    this.logoutLink = page.getByRole("link", { name: "Logout", exact: true }).first();
    this.logoutHeading = page.getByRole("heading", { name: "Account Logout" });
    this.continueLink = page.getByRole("link", { name: "Continue" });
  }

  /** Verifies that the authenticated account dashboard is displayed. */
  async isMyAccountPageExists(): Promise<boolean> {
    await this.heading.waitFor({ state: "visible", timeout: 10000 }).catch(() => undefined);
    return await this.heading.isVisible();
  }

  /** Opens the authenticated My Account dashboard from the account menu. */
  async openMyAccountDashboard(): Promise<void> {
    await this.page.getByRole("button", { name: "My Account" }).click();
    await this.page.getByRole("link", { name: "My Account", exact: true }).first().click();
  }

  /** Opens logout from the account page sidebar. */
  async logout(): Promise<void> {
    await this.logoutLink.click();
  }

  /** Verifies that the logout confirmation page is displayed. */
  async isLogoutPageExists(): Promise<boolean> {
    return await this.logoutHeading.isVisible();
  }

  /** Continues from logout confirmation to the homepage. */
  async continueAfterLogout(): Promise<void> {
    await this.continueLink.click();
  }
}
