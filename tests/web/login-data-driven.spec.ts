/**
 * Test Case: Data-driven OpenCart login
 *
 * Tags: @master @datadriven @regression @web
 */
import { test, expect } from "../../fixtures/pageFixtures";
import { DataProvider } from "../../utils/DataReader";

type LoginDataRow = {
  testName: string;
  TestName?: string;
  email: string;
  password: string;
  expected: "success" | "failure";
};

const loginData = DataProvider.readJson(
  "testdata/opencart_logindata.json",
) as LoginDataRow[];

for (const [index, row] of loginData.entries()) {
  const scenarioName = row.testName ?? row.TestName ?? "Login";

  test(`${scenarioName} row ${index + 1} - ${row.expected} @master @datadriven @regression @web`, async ({
    homePage,
    loginPage,
    accountPage,
  }) => {
    let warning: string | undefined;

    await test.step("1) Open the login page", async () => {
      await homePage.openLogin();
      expect(await loginPage.isLoginPageExists()).toBeTruthy();
    });

    await test.step("2) Submit external-file credentials without replacing blanks", async () => {
      const hasCredentials = Boolean(row.email.trim() && row.password.trim());
      if (row.expected === "failure" && hasCredentials) {
        warning = await loginPage.loginAndGetWarning(
          row.email,
          row.password,
        );
      } else {
        await loginPage.login(row.email, row.password);
      }
    });

    await test.step("3) Validate the expected login result", async () => {
      if (row.expected === "success") {
        expect(await accountPage.isMyAccountPageExists()).toBeTruthy();
      } else {
        const hasCredentials = Boolean(row.email.trim() && row.password.trim());
        if (hasCredentials) {
          expect(warning).toMatch(
            /^Warning: (No match for E-Mail Address and\/or Password\.|Your account has exceeded allowed number of login attempts\. Please try again in 1 hour\.)$/,
          );
        } else {
          await loginPage.login(row.email, row.password);
        }

        expect(await accountPage.isMyAccountPageExists()).toBeFalsy();
        if (!hasCredentials) {
          expect(await loginPage.isLoginPageExists()).toBeTruthy();
        }
      }
    });

    console.log(
      `✅ Data-driven login scenario '${scenarioName}' completed successfully!`,
    );
  });
}
