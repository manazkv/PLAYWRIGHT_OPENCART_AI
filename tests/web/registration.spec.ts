/**
 * Test Case: OpenCart user registration
 *
 * Tags: @master @sanity @regression @web
 */
import { test, expect } from "../../fixtures/pageFixtures";
import { RandomDataUtil } from "../../utils/dataGenerator";

test("User registration flow @master @sanity @regression @web", async ({
  homePage,
  registerPage,
  accountPage,
}) => {
  const user = RandomDataUtil.getRegistrationData();

  await test.step("1) Open application and navigate to registration", async () => {
    await homePage.openRegister();
  });

  await test.step("2) Verify registration page and submit valid data", async () => {
    expect(await registerPage.isRegisterPageExists()).toBeTruthy();
    await registerPage.register(user);
  });

  await test.step("3) Verify account creation and authenticated navigation", async () => {
    expect(await registerPage.isAccountCreated()).toBeTruthy();
    await accountPage.openMyAccountDashboard();
    expect(await accountPage.isMyAccountPageExists()).toBeTruthy();
  });

  console.log("✅ Registration flow completed successfully!");
});
