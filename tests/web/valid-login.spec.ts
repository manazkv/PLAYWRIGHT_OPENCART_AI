/**
 * Test Case: OpenCart valid login
 *
 * Tags: @master @sanity @regression @web
 */
import { test, expect } from "../../fixtures/pageFixtures";
import { RandomDataUtil } from "../../utils/dataGenerator";

test("Valid login flow @master @sanity @regression @web", async ({
  homePage,
  registerPage,
  loginPage,
  accountPage,
}) => {
  const user = RandomDataUtil.getRegistrationData();

  await test.step("1) Register a valid customer", async () => {
    await homePage.openRegister();
    await registerPage.register(user);
    expect(await registerPage.isAccountCreated()).toBeTruthy();
  });

  await test.step("2) Logout before testing login", async () => {
    await homePage.logout();
  });

  await test.step("3) Open login and submit valid credentials", async () => {
    await homePage.openLogin();
    expect(await loginPage.isLoginPageExists()).toBeTruthy();
    await loginPage.login(user.email, user.password);
  });

  await test.step("4) Verify authenticated account dashboard", async () => {
    expect(await accountPage.isMyAccountPageExists()).toBeTruthy();
  });

  console.log("✅ Valid login flow completed successfully!");
});
