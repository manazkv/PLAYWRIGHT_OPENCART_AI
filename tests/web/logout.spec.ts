/**
 * Test Case: OpenCart logout
 *
 * Tags: @master @sanity @regression @web
 */
import { test, expect } from "../../fixtures/pageFixtures";
import { RandomDataUtil } from "../../utils/dataGenerator";

test("Logout flow @master @sanity @regression @web", async ({
  homePage,
  registerPage,
  accountPage,
}) => {
  const user = RandomDataUtil.getRegistrationData();

  await test.step("1) Register and authenticate a customer", async () => {
    await homePage.openRegister();
    await registerPage.register(user);
    expect(await registerPage.isAccountCreated()).toBeTruthy();
  });

  await test.step("2) Open logout option and confirm logout", async () => {
    await accountPage.logout();
    expect(await accountPage.isLogoutPageExists()).toBeTruthy();
  });

  await test.step("3) Continue and verify authenticated options are unavailable", async () => {
    await accountPage.continueAfterLogout();
    expect(await homePage.isLogoutOptionVisible()).toBeFalsy();
  });

  console.log("✅ Logout flow completed successfully!");
});
