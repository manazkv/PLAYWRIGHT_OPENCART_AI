import { Page, Locator } from "@playwright/test";
import { AdminCustomerDetailsPage } from "./AdminCustomerDetailsPage";

export class AdminCustomersPage {
  private readonly page: Page;

  // Locators
  private readonly emailFilterInput: Locator;
  private readonly filterButton: Locator;
  private readonly customerTable: Locator;

  constructor(page: Page) {
    this.page = page;
    this.emailFilterInput = page.getByRole("textbox", { name: "E-Mail" });
    this.filterButton = page.getByRole("button", { name: "Filter" });
    this.customerTable = page.getByRole("table");
  }

  /** Opens the customer list using the active admin session token. */
  async openCustomerList(adminUrl: string): Promise<void> {
    const token = new URL(this.page.url()).searchParams.get("user_token");
    if (!token) {
      throw new Error("Admin user_token was not found after login");
    }

    const url = new URL(adminUrl);
    url.searchParams.set("route", "customer/customer");
    url.searchParams.set("user_token", token);
    await this.page.goto(url.toString());
  }

  /** Filters for a customer email and opens its details page. */
  async openCustomer(email: string): Promise<AdminCustomerDetailsPage> {
    await this.emailFilterInput.fill(email);
    await this.filterButton.click();

    const row = this.customerTable.getByRole("row").filter({ hasText: email });
    await row.getByRole("link", { name: "Edit" }).click();
    return new AdminCustomerDetailsPage(this.page);
  }
}
