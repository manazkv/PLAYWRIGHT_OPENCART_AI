import { test, expect } from "@playwright/test";
import dotenv from "dotenv";
import { Routes } from "../../api/endpoints/routes";
import { DataProvider } from "../../utils/DataReader";
import { buildApiUrl } from "../../utils/apiHelpers";

dotenv.config();

type ProductPayload = {
  title: string;
  price: number;
  description: string;
  image: string;
  category: string;
};

type Product = ProductPayload & {
  id: number;
};

type ApiPayloadData = {
  productCreate: ProductPayload;
  productUpdate: ProductPayload;
};

test.describe("FakeStore Products API Tests", () => {
  const BASE_URL = process.env.API_BASE_URL ?? Routes.BASE_URL;
  const PRODUCT_ID = Number(process.env.PRODUCT_ID ?? "1");
  const LIMIT = Number(process.env.LIMIT ?? "3");
  const payloadData = DataProvider.readJson(
    "testdata/fakestore_api_payloads.json",
  ) as ApiPayloadData;

  test("GET - All products @master @sanity @api", async ({ request }) => {
    const response = await request.get(buildApiUrl(BASE_URL, Routes.GET_ALL_PRODUCTS));
    expect(response.status()).toBe(200);

    const body = (await response.json()) as Product[];
    expect(Array.isArray(body)).toBeTruthy();
    expect(body.length).toBeGreaterThan(0);

    for (const product of body) {
      expect(typeof product.id).toBe("number");
      expect(typeof product.title).toBe("string");
      expect(typeof product.price).toBe("number");
      expect(typeof product.category).toBe("string");
      expect(typeof product.image).toBe("string");
    }
  });

  test("GET - Product by ID @master @sanity @api", async ({ request }) => {
    const response = await request.get(
      buildApiUrl(BASE_URL, Routes.GET_PRODUCT_BY_ID, { id: PRODUCT_ID }),
    );
    expect(response.status()).toBe(200);

    const body = (await response.json()) as Product;
    expect(body.id).toBe(PRODUCT_ID);
    expect(typeof body.title).toBe("string");
    expect(typeof body.price).toBe("number");
    expect(typeof body.category).toBe("string");
    expect(typeof body.image).toBe("string");
  });

  test("GET - Products with limit @master @sanity @api", async ({ request }) => {
    const response = await request.get(
      buildApiUrl(BASE_URL, Routes.GET_PRODUCTS_WITH_LIMIT, { limit: LIMIT }),
    );
    expect(response.status()).toBe(200);

    const body = (await response.json()) as Product[];
    expect(Array.isArray(body)).toBeTruthy();
    expect(body).toHaveLength(LIMIT);
  });

  test("GET - Products sorted ascending @master @regression @api", async ({ request }) => {
    const response = await request.get(
      buildApiUrl(BASE_URL, Routes.GET_PRODUCTS_SORTED, { order: "asc" }),
    );
    expect(response.status()).toBe(200);

    const body = (await response.json()) as Product[];
    const ids = body.map((product) => product.id);
    expect(ids).toEqual([...ids].sort((a, b) => a - b));
  });

  test("GET - Products sorted descending @master @regression @api", async ({ request }) => {
    const response = await request.get(
      buildApiUrl(BASE_URL, Routes.GET_PRODUCTS_SORTED, { order: "desc" }),
    );
    expect(response.status()).toBe(200);

    const body = (await response.json()) as Product[];
    const ids = body.map((product) => product.id);
    expect(ids).toEqual([...ids].sort((a, b) => b - a));
  });

  test("GET - All product categories @master @sanity @api", async ({ request }) => {
    const response = await request.get(
      buildApiUrl(BASE_URL, Routes.GET_ALL_CATEGORIES),
    );
    expect(response.status()).toBe(200);

    const body = (await response.json()) as string[];
    expect(Array.isArray(body)).toBeTruthy();
    expect(body.length).toBeGreaterThan(0);
    expect(body.every((category) => typeof category === "string")).toBeTruthy();
  });

  test("GET - Products by category @master @sanity @api", async ({ request }) => {
    const category = "electronics";
    const response = await request.get(
      buildApiUrl(BASE_URL, Routes.GET_PRODUCTS_BY_CATEGORY, { category }),
    );
    expect(response.status()).toBe(200);

    const body = (await response.json()) as Product[];
    expect(Array.isArray(body)).toBeTruthy();
    expect(body.length).toBeGreaterThan(0);
    expect(body.every((product) => product.category === category)).toBeTruthy();
  });

  test("POST - Create product @master @regression @api", async ({ request }) => {
    const payload = payloadData.productCreate;
    const response = await request.post(
      buildApiUrl(BASE_URL, Routes.CREATE_PRODUCT),
      { data: payload },
    );
    expect(response.status()).toBe(201);

    const body = (await response.json()) as Product;
    expect(typeof body.id).toBe("number");
    expect(body).toMatchObject(payload);
  });

  test("PUT - Update product @master @regression @api", async ({ request }) => {
    const payload = payloadData.productUpdate;
    const response = await request.put(
      buildApiUrl(BASE_URL, Routes.UPDATE_PRODUCT, { id: PRODUCT_ID }),
      { data: payload },
    );
    expect(response.status()).toBe(200);

    const body = (await response.json()) as Product;
    expect(body.id).toBe(PRODUCT_ID);
    expect(body).toMatchObject(payload);
  });

  test("DELETE - Delete product @master @regression @api", async ({ request }) => {
    const response = await request.delete(
      buildApiUrl(BASE_URL, Routes.DELETE_PRODUCT, { id: PRODUCT_ID }),
    );
    expect(response.status()).toBe(200);

    const body = (await response.json()) as Product;
    expect(body.id).toBe(PRODUCT_ID);
  });
});
