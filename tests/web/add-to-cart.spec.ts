/**
 * Test Case: OpenCart add product to cart
 *
 * Tags: @master @sanity @regression @web
 */
import { test, expect } from "../../fixtures/pageFixtures";
import { Helper } from "../../utils/helper";

test("Add product to cart @master @sanity @regression @web", async ({
  homePage,
  searchPage,
  productPage,
  cartPage,
}) => {
  const product = Helper.getProductDetails();

  await test.step("1) Search and open the product", async () => {
    await homePage.searchProduct(product.productName);
    expect(await searchPage.isProductVisible(product.productName)).toBeTruthy();
    await searchPage.openProduct(product.productName);
  });

  await test.step("2) Open product details and add quantity", async () => {
    expect(await productPage.isProductPageExists(product.productName)).toBeTruthy();
    await productPage.addToCart(product.productQuantity);
  });

  await test.step("3) Verify confirmation and cart quantity", async () => {
    expect(await productPage.isSuccessMessageVisible()).toBeTruthy();
    await homePage.openShoppingCart();
    expect(await cartPage.isCartPageExists()).toBeTruthy();
    const row = await cartPage.getCartRow(product.productName);
    expect(row?.quantity).toBe(product.productQuantity);
  });

  console.log("✅ Add-to-cart flow completed successfully!");
});
