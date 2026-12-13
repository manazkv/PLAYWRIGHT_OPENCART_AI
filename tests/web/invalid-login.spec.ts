/**
 * Test Case: OpenCart invalid login
 *
 * Tags: @master @sanity @regression @web
 */
import { test, expect } from "../../fixtures/pageFixtures";

test("Invalid login flow @master @sanity @regression @web", async ({
  homePage,
  loginPage,
  accountPage,
}) => {
  await test.step("1) Navigate to login", async () => {
    await homePage.openLogin();
  });

  await test.step("2) Submit invalid credentials", async () => {
    await loginPage.login("invalid.customer@example.com", "Invalid@123");
  });

  await test.step("3) Verify rejection and warning", async () => {
    expect(await loginPage.isInvalidLoginWarningVisible()).toBeTruthy();
    expect(await accountPage.isMyAccountPageExists()).toBeFalsy();
  });

  console.log("✅ Invalid login flow completed successfully!");
});
