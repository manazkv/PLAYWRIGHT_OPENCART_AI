import { Page, Locator } from "@playwright/test";

export type RegistrationData = {
  firstName: string;
  lastName: string;
  email: string;
  telephone?: string;
  password: string;
  passwordConfirmation?: string;
};

export class RegisterPage {
  private readonly page: Page;

  // Locators
  private readonly heading: Locator;
  private readonly firstNameInput: Locator;
  private readonly lastNameInput: Locator;
  private readonly emailInput: Locator;
  private readonly telephoneInput: Locator;
  private readonly passwordInput: Locator;
  private readonly passwordConfirmationInput: Locator;
  private readonly privacyPolicyCheckbox: Locator;
  private readonly continueButton: Locator;
  private readonly createdHeading: Locator;

  constructor(page: Page) {
    this.page = page;

    // Initialize locators with actual OpenCart field IDs
    this.heading = page.getByRole("heading", { name: "Register Account" });
    this.firstNameInput = page.getByRole("textbox", { name: "* First Name" });
    this.lastNameInput = page.getByRole("textbox", { name: "* Last Name" });
    this.emailInput = page.getByRole("textbox", { name: "* E-Mail" });
    this.telephoneInput = page.getByRole("textbox", {
      name: "* Telephone",
      exact: true,
    });
    this.passwordInput = page.getByRole("textbox", {
      name: "* Password",
      exact: true,
    });
    this.passwordConfirmationInput = page.getByRole("textbox", {
      name: "* Password Confirm",
      exact: true,
    });
    this.privacyPolicyCheckbox = page.getByRole("checkbox").last();
    this.continueButton = page.getByRole("button", { name: "Continue", exact: true });
    this.createdHeading = page.getByRole("heading", { name: "Your Account Has Been Created!" });
  }

  /** Verifies that the registration page is displayed. */
  async isRegisterPageExists(): Promise<boolean> {
    return await this.heading.isVisible();
  }

  /** Completes the actual registration fields exposed by this OpenCart version. */
  async register(user: RegistrationData): Promise<void> {
    await this.firstNameInput.fill(user.firstName);
    await this.lastNameInput.fill(user.lastName);
    await this.emailInput.fill(user.email);
    if (user.telephone && (await this.telephoneInput.count()) > 0) {
      await this.telephoneInput.fill(user.telephone);
    }
    await this.passwordInput.fill(user.password);
    if (
      user.passwordConfirmation &&
      (await this.passwordConfirmationInput.count()) > 0
    ) {
      await this.passwordConfirmationInput.fill(user.passwordConfirmation);
    }
    await this.privacyPolicyCheckbox.check();
    await this.page.locator("form").filter({ has: this.firstNameInput }).evaluate((form: HTMLFormElement) => {
      form.requestSubmit();
    });
  }

  /** Verifies that registration succeeded. */
  async isAccountCreated(): Promise<boolean> {
    await this.createdHeading.waitFor({ state: "visible", timeout: 10000 }).catch(() => undefined);
    return await this.createdHeading.isVisible();
  }
}
