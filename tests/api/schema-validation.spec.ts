import { test, expect } from "@playwright/test";
import Ajv from "ajv";
import dotenv from "dotenv";
import { Routes } from "../../api/endpoints/routes";
import { DataProvider } from "../../utils/DataReader";
import { buildApiUrl } from "../../utils/apiHelpers";

dotenv.config();

test.describe("FakeStore Response Schema Tests", () => {
  const BASE_URL = process.env.API_BASE_URL ?? Routes.BASE_URL;
  const PRODUCT_ID = Number(process.env.PRODUCT_ID ?? "1");
  const USER_ID = Number(process.env.USER_ID ?? "1");
  const CART_ID = Number(process.env.CART_ID ?? "1");
  const ajv = new Ajv({ allErrors: true });

  test("GET - Product response schema @master @schema @api", async ({ request }) => {
    const response = await request.get(
      buildApiUrl(BASE_URL, Routes.GET_PRODUCT_BY_ID, { id: PRODUCT_ID }),
    );
    expect(response.status()).toBe(200);

    const body = await response.json();
    const schema = DataProvider.readJson("api/schemas/product_api_schema.json");
    const validate = ajv.compile(schema);
    expect(validate(body), JSON.stringify(validate.errors)).toBeTruthy();
  });

  test("GET - User response schema @master @schema @api", async ({ request }) => {
    const response = await request.get(
      buildApiUrl(BASE_URL, Routes.GET_USER_BY_ID, { id: USER_ID }),
    );
    expect(response.status()).toBe(200);

    const body = await response.json();
    const schema = DataProvider.readJson("api/schemas/user_api_schema.json");
    const validate = ajv.compile(schema);
    expect(validate(body), JSON.stringify(validate.errors)).toBeTruthy();
  });

  test("GET - Cart response schema @master @schema @api", async ({ request }) => {
    const response = await request.get(
      buildApiUrl(BASE_URL, Routes.GET_CART_BY_ID, { id: CART_ID }),
    );
    expect(response.status()).toBe(200);

    const body = await response.json();
    const schema = DataProvider.readJson("api/schemas/cart_api_schema.json");
    const validate = ajv.compile(schema);
    expect(validate(body), JSON.stringify(validate.errors)).toBeTruthy();
  });
});
