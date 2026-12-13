/**
 * Test Case: OpenCart end-to-end shopping
 *
 * Tags: @master @regression @end-to-end @web
 */
import { test, expect } from "../../fixtures/pageFixtures";
import { Helper } from "../../utils/helper";
import { RandomDataUtil } from "../../utils/dataGenerator";

test("End-to-end shopping flow @master @regression @end-to-end @web", async ({
  page,
  homePage,
  registerPage,
  accountPage,
  loginPage,
  searchPage,
  productPage,
  cartPage,
}) => {
  const user = RandomDataUtil.getRegistrationData();
  const product = Helper.getProductDetails();
  const quantity = "2";

  await test.step("1) Register a new customer", async () => {
    await page.goto("http://localhost/opencart/upload/");
    await homePage.openRegister();
    await registerPage.register(user);
    expect(await registerPage.isAccountCreated()).toBeTruthy();
  });

  await test.step("2) Logout and log in again", async () => {
    await accountPage.logout();
    expect(await accountPage.isLogoutPageExists()).toBeTruthy();
    await accountPage.continueAfterLogout();
    await homePage.openLogin();
    await loginPage.login(user.email, user.password);
    expect(await accountPage.isMyAccountPageExists()).toBeTruthy();
  });

  await test.step("3) Search, open, and add the product", async () => {
    await homePage.searchProduct(product.productName);
    expect(await searchPage.isProductVisible(product.productName)).toBeTruthy();
    await searchPage.openProduct(product.productName);
    expect(await productPage.isProductPageExists(product.productName)).toBeTruthy();
    await productPage.addToCart(quantity);
    expect(await productPage.isSuccessMessageVisible()).toBeTruthy();
  });

  await test.step("4) Validate product, quantity, price, and total", async () => {
    await homePage.openShoppingCart();
    expect(await cartPage.isCartPageExists()).toBeTruthy();
    const row = await cartPage.getCartRow(product.productName);
    expect(row?.quantity).toBe(quantity);
    expect(row?.unitPrice).toBe(product.totalPrice);
    expect(await cartPage.isCartTotalVisible("$1,202.00")).toBeTruthy();
  });

  console.log("✅ End-to-end shopping flow completed successfully!");
});
