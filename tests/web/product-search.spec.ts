/**
 * Test Case: OpenCart product search
 *
 * Tags: @master @sanity @regression @web
 */
import { test, expect } from "../../fixtures/pageFixtures";
import { Helper } from "../../utils/helper";

test("Product search flow @master @sanity @regression @web", async ({
  homePage,
  searchPage,
}) => {
  const productName = Helper.getProductDetails().productName;

  await test.step("1) Search for a known product", async () => {
    await homePage.searchProduct(productName);
  });

  await test.step("2) Verify search page and matching product", async () => {
    expect(await searchPage.isSearchPageExists()).toBeTruthy();
    expect(await searchPage.isProductVisible(productName)).toBeTruthy();
  });

  console.log("✅ Product search flow completed successfully!");
});
