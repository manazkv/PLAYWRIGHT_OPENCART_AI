import { Page, Locator } from "@playwright/test";

export class LoginPage {
  private readonly page: Page;

  // Locators
  private readonly heading: Locator;
  private readonly emailInput: Locator;
  private readonly passwordInput: Locator;
  private readonly loginButton: Locator;
  private readonly warningAlert: Locator;

  constructor(page: Page) {
    this.page = page;
    this.heading = page.getByRole("heading", { name: "Returning Customer" });
    this.emailInput = page.getByRole("textbox", { name: "E-Mail Address" });
    this.passwordInput = page.getByRole("textbox", { name: "Password" });
    this.loginButton = page.getByRole("button", { name: "Login" });
    this.warningAlert = page.getByText("Warning: No match for E-Mail Address and/or Password.", { exact: false }).first();
  }

  /** Verifies that the login page is displayed. */
  async isLoginPageExists(): Promise<boolean> {
    return await this.heading.isVisible();
  }

  /** Fills blank or populated credentials exactly as supplied and submits login. */
  async login(email: string, password: string): Promise<void> {
    await this.submitLogin(email, password);
  }

  /** Submits login and returns the warning from the login response JSON. */
  async loginAndGetWarning(
    email: string,
    password: string,
  ): Promise<string | undefined> {
    const responsePromise = this.page.waitForResponse(
      (response) =>
        response.request().method() === "POST" &&
        response.url().includes("route=account/login.login"),
    );

    await this.submitLogin(email, password);
    const response = await responsePromise;
    const body = (await response.json()) as {
      error?: { warning?: string };
    };
    return body.error?.warning;
  }

  private async submitLogin(email: string, password: string): Promise<void> {
    await this.emailInput.fill(email.trim());
    await this.passwordInput.fill(password.trim());
    await this.loginButton.click();
  }

  /** Verifies the OpenCart invalid-login warning. */
  async isInvalidLoginWarningVisible(): Promise<boolean> {
    const alert = this.page.locator(".alert-danger").first();
    await alert.waitFor({ state: "visible", timeout: 5000 }).catch(() => undefined);
    return await alert.isVisible();
  }
}
