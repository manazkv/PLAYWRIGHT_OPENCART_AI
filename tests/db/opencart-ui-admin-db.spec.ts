import { test, expect } from "../../fixtures/pageFixtures";
import dotenv from "dotenv";
import { executeQuery } from "../../utils/dbClient";
import { RandomDataUtil } from "../../utils/dataGenerator";

dotenv.config();

type CustomerRow = {
  firstname: string;
  lastname: string;
  email: string;
  status: number | string;
  date_added: Date | string | null;
};

test.describe("OpenCart UI + Admin + MySQL", () => {
  test("Registered customer is consistent across frontend, admin, and database @master @end-to-end @db @web", async ({
    homePage,
    registerPage,
    adminLoginPage,
    adminCustomersPage,
  }) => {
    const user = {
      firstName: RandomDataUtil.getFirstName(),
      lastName: RandomDataUtil.getLastName(),
      email: RandomDataUtil.getUniqueEmail(),
      telephone: RandomDataUtil.getPhoneNumber(),
      password: RandomDataUtil.getPassword(12),
      passwordConfirmation: "",
    };
    user.passwordConfirmation = user.password;

    const adminUrl =
      process.env.ADMIN_APP_URL ??
      "http://localhost/opencart/upload/admin/index.php";
    const adminUsername = process.env.ADMIN_USERNAME;
    const adminPassword = process.env.ADMIN_PASSWORD;

    if (!adminUsername || !adminPassword) {
      throw new Error(
        "ADMIN_USERNAME and ADMIN_PASSWORD must be configured in .env",
      );
    }

    try {
      await test.step("1) Register a unique customer through the frontend", async () => {
        await homePage.openRegister();
        expect(await registerPage.isRegisterPageExists()).toBeTruthy();
        await registerPage.register(user);
        expect(
          await registerPage.isAccountCreated(),
          "Frontend registration did not show the account-created confirmation",
        ).toBeTruthy();
      });

      await test.step("2) Verify the customer in the admin portal", async () => {
        await adminLoginPage.login(adminUrl, adminUsername, adminPassword);
        await adminCustomersPage.openCustomerList(adminUrl);
        const detailsPage = await adminCustomersPage.openCustomer(user.email);
        const details = await detailsPage.getCustomerDetails();

        expect(details.firstName, "Admin first name mismatch").toBe(
          user.firstName,
        );
        expect(details.lastName, "Admin last name mismatch").toBe(
          user.lastName,
        );
        expect(details.email, "Admin email mismatch").toBe(user.email);
        expect(details.statusEnabled, "Admin customer status mismatch").toBe(
          true,
        );
      });

      await test.step("3) Verify the customer in MySQL", async () => {
        const [rows] = await executeQuery(
          "SELECT firstname, lastname, email, status, date_added FROM oc_customer WHERE email = ?",
          [user.email],
        );
        const customers = rows as CustomerRow[];

        expect(
          customers,
          "Expected exactly one database customer for the generated email",
        ).toHaveLength(1);

        const customer = customers[0];
        expect(customer.firstname, "Database first name mismatch").toBe(
          user.firstName,
        );
        expect(customer.lastname, "Database last name mismatch").toBe(
          user.lastName,
        );
        expect(customer.email, "Database email mismatch").toBe(user.email);
        expect(Number(customer.status), "Database status mismatch").toBe(1);
        expect(customer.date_added, "Database date_added is missing").toBeTruthy();
      });
    } finally {
      await executeQuery("DELETE FROM oc_customer WHERE email = ?", [
        user.email,
      ]);
    }
  });
});
