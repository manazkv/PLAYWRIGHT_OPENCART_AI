import { test as base } from "@playwright/test";
import dotenv from "dotenv";
import { HomePage } from "../pages/HomePage";
import { RegisterPage } from "../pages/RegisterPage";
import { LoginPage } from "../pages/LoginPage";
import { AccountPage } from "../pages/AccountPage";
import { SearchPage } from "../pages/SearchPage";
import { ProductPage } from "../pages/ProductPage";
import { CartPage } from "../pages/CartPage";
import { AdminLoginPage } from "../pages/AdminLoginPage";
import { AdminCustomersPage } from "../pages/AdminCustomersPage";
import { AdminCustomerDetailsPage } from "../pages/AdminCustomerDetailsPage";

dotenv.config();

const APP_URL = process.env.WEB_APP_URL;

if (!APP_URL) {
  throw new Error("WEB_APP_URL must be configured in .env");
}

type PageFixtures = {
  homePage: HomePage;
  registerPage: RegisterPage;
  loginPage: LoginPage;
  accountPage: AccountPage;
  searchPage: SearchPage;
  productPage: ProductPage;
  cartPage: CartPage;
  adminLoginPage: AdminLoginPage;
  adminCustomersPage: AdminCustomersPage;
  adminCustomerDetailsPage: AdminCustomerDetailsPage;
};

export const test = base.extend<PageFixtures>({
  homePage: async ({ page }, use) => {
    await page.goto(APP_URL);
    await use(new HomePage(page));
  },
  registerPage: async ({ page }, use) => {
    await use(new RegisterPage(page));
  },
  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page));
  },
  accountPage: async ({ page }, use) => {
    await use(new AccountPage(page));
  },
  searchPage: async ({ page }, use) => {
    await use(new SearchPage(page));
  },
  productPage: async ({ page }, use) => {
    await use(new ProductPage(page));
  },
  cartPage: async ({ page }, use) => {
    await use(new CartPage(page));
  },
  adminLoginPage: async ({ page }, use) => {
    await use(new AdminLoginPage(page));
  },
  adminCustomersPage: async ({ page }, use) => {
    await use(new AdminCustomersPage(page));
  },
  adminCustomerDetailsPage: async ({ page }, use) => {
    await use(new AdminCustomerDetailsPage(page));
  },
});

export { expect } from "@playwright/test";
