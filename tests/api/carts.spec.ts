import { test, expect } from "@playwright/test";
import dotenv from "dotenv";
import { Routes } from "../../api/endpoints/routes";
import { DataProvider } from "../../utils/DataReader";
import { buildApiUrl } from "../../utils/apiHelpers";

dotenv.config();

type CartProduct = {
  productId: number;
  quantity: number;
};

type CartPayload = {
  date: string;
  products: CartProduct[];
};

type Cart = CartPayload & {
  id: number;
  userId: number;
};

type ApiPayloadData = {
  cartCreate: CartPayload;
  cartUpdate: CartPayload;
};

test.describe("FakeStore Carts API Tests", () => {
  const BASE_URL = process.env.API_BASE_URL ?? Routes.BASE_URL;
  const USER_ID = Number(process.env.USER_ID ?? "1");
  const CART_ID = Number(process.env.CART_ID ?? "1");
  const LIMIT = Number(process.env.LIMIT ?? "3");
  const START_DATE = process.env.START_DATE ?? "2019-12-10";
  const END_DATE = process.env.END_DATE ?? "2020-10-10";
  const payloadData = DataProvider.readJson(
    "testdata/fakestore_api_payloads.json",
  ) as ApiPayloadData;

  test("GET - All carts @master @sanity @api", async ({ request }) => {
    const response = await request.get(buildApiUrl(BASE_URL, Routes.GET_ALL_CARTS));
    expect(response.status()).toBe(200);

    const body = (await response.json()) as Cart[];
    expect(Array.isArray(body)).toBeTruthy();
    expect(body.length).toBeGreaterThan(0);
  });

  test("GET - Cart by ID @master @sanity @api", async ({ request }) => {
    const response = await request.get(
      buildApiUrl(BASE_URL, Routes.GET_CART_BY_ID, { id: CART_ID }),
    );
    expect(response.status()).toBe(200);

    const body = (await response.json()) as Cart;
    expect(body.id).toBe(CART_ID);
  });

  test("GET - Carts by date range @master @regression @api", async ({ request }) => {
    const response = await request.get(
      buildApiUrl(BASE_URL, Routes.GET_CARTS_BY_DATE_RANGE, {
        startdate: START_DATE,
        enddate: END_DATE,
      }),
    );
    expect(response.status()).toBe(200);

    const body = (await response.json()) as Cart[];
    expect(Array.isArray(body)).toBeTruthy();
    const start = Date.parse(START_DATE);
    const end = Date.parse(END_DATE);
    for (const cart of body) {
      const cartDate = Date.parse(cart.date);
      expect(cartDate).toBeGreaterThanOrEqual(start);
      expect(cartDate).toBeLessThanOrEqual(end);
    }
  });

  test("GET - User cart @master @sanity @api", async ({ request }) => {
    const response = await request.get(
      buildApiUrl(BASE_URL, Routes.GET_USER_CART, { userId: USER_ID }),
    );
    expect(response.status()).toBe(200);

    const body = (await response.json()) as Cart[];
    expect(Array.isArray(body)).toBeTruthy();
    expect(body.length).toBeGreaterThan(0);
    expect(body.every((cart) => cart.userId === USER_ID)).toBeTruthy();
  });

  test("GET - Carts with limit @master @sanity @api", async ({ request }) => {
    const response = await request.get(
      buildApiUrl(BASE_URL, Routes.GET_CARTS_WITH_LIMIT, { limit: LIMIT }),
    );
    expect(response.status()).toBe(200);

    const body = (await response.json()) as Cart[];
    expect(Array.isArray(body)).toBeTruthy();
    expect(body).toHaveLength(LIMIT);
  });

  test("GET - Carts sorted ascending @master @regression @api", async ({ request }) => {
    const response = await request.get(
      buildApiUrl(BASE_URL, Routes.GET_CARTS_SORTED, { order: "asc" }),
    );
    expect(response.status()).toBe(200);

    const body = (await response.json()) as Cart[];
    const ids = body.map((cart) => cart.id);
    expect(ids).toEqual([...ids].sort((a, b) => a - b));
  });

  test("GET - Carts sorted descending @master @regression @api", async ({ request }) => {
    const response = await request.get(
      buildApiUrl(BASE_URL, Routes.GET_CARTS_SORTED, { order: "desc" }),
    );
    expect(response.status()).toBe(200);

    const body = (await response.json()) as Cart[];
    const ids = body.map((cart) => cart.id);
    expect(ids).toEqual([...ids].sort((a, b) => b - a));
  });

  test("POST - Create cart @master @regression @api", async ({ request }) => {
    const payload = { ...payloadData.cartCreate, userId: USER_ID };
    const response = await request.post(
      buildApiUrl(BASE_URL, Routes.CREATE_CART),
      { data: payload },
    );
    expect(response.status()).toBe(201);

    const body = (await response.json()) as Cart;
    expect(typeof body.id).toBe("number");
    expect(body).toMatchObject(payload);
  });

  test("PUT - Update cart @master @regression @api", async ({ request }) => {
    const payload = { ...payloadData.cartUpdate, userId: USER_ID };
    const response = await request.put(
      buildApiUrl(BASE_URL, Routes.UPDATE_CART, { id: CART_ID }),
      { data: payload },
    );
    expect(response.status()).toBe(200);

    const body = (await response.json()) as Cart;
    expect(body.id).toBe(CART_ID);
    expect(body).toMatchObject(payload);
  });

  test("DELETE - Delete cart @master @regression @api", async ({ request }) => {
    const response = await request.delete(
      buildApiUrl(BASE_URL, Routes.DELETE_CART, { id: CART_ID }),
    );
    expect(response.status()).toBe(200);

    const body = (await response.json()) as Cart;
    expect(body.id).toBe(CART_ID);
  });
});
