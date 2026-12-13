import { Page, Locator } from "@playwright/test";

export type AdminCustomerDetails = {
  firstName: string;
  lastName: string;
  email: string;
  statusEnabled: boolean;
};

export class AdminCustomerDetailsPage {
  private readonly page: Page;

  // Locators
  private readonly firstNameInput: Locator;
  private readonly lastNameInput: Locator;
  private readonly emailInput: Locator;
  private readonly statusCheckbox: Locator;

  constructor(page: Page) {
    this.page = page;
    this.firstNameInput = page.getByRole("textbox", { name: "* First Name" });
    this.lastNameInput = page.getByRole("textbox", { name: "* Last Name" });
    this.emailInput = page.getByRole("textbox", { name: "* E-Mail" });
    this.statusCheckbox = page.locator("#input-status");
  }

  /** Reads the customer fields displayed by the admin portal. */
  async getCustomerDetails(): Promise<AdminCustomerDetails> {
    return {
      firstName: await this.firstNameInput.inputValue(),
      lastName: await this.lastNameInput.inputValue(),
      email: await this.emailInput.inputValue(),
      statusEnabled: await this.statusCheckbox.isChecked(),
    };
  }
}
