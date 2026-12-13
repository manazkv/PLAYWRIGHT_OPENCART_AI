import { test, expect } from "@playwright/test";
import dotenv from "dotenv";
import { Routes } from "../../api/endpoints/routes";
import { DataProvider } from "../../utils/DataReader";
import { buildApiUrl } from "../../utils/apiHelpers";

dotenv.config();

type ApiPayloadData = {
  cartCreate: CartPayload;
  cartUpdate: CartPayload;
};

type CartPayload = {
  date: string;
  products: Array<{
    productId: number;
    quantity: number;
  }>;
};

test.describe.serial("FakeStore Cart CRUD API Workflow", () => {
  const BASE_URL = process.env.API_BASE_URL ?? Routes.BASE_URL;
  const USER_ID = Number(process.env.USER_ID ?? "1");
  const payloadData = DataProvider.readJson(
    "testdata/fakestore_api_payloads.json",
  ) as ApiPayloadData;

  test("POST/PUT/DELETE - Cart CRUD workflow @master @end-to-end @api", async ({ request }) => {
    const createPayload = { ...payloadData.cartCreate, userId: USER_ID };
    const createResponse = await request.post(
      buildApiUrl(BASE_URL, Routes.CREATE_CART),
      { data: createPayload },
    );
    expect(createResponse.status()).toBe(201);
    const created = (await createResponse.json()) as {
      id: number;
      userId: number;
      products: CartPayload["products"];
    };
    expect(typeof created.id).toBe("number");
    expect(created.userId).toBe(USER_ID);
    expect(created.products).toEqual(createPayload.products);

    const updatePayload = { ...payloadData.cartUpdate, userId: USER_ID };
    const updateResponse = await request.put(
      buildApiUrl(BASE_URL, Routes.UPDATE_CART, { id: created.id }),
      { data: updatePayload },
    );
    expect(updateResponse.status()).toBe(200);
    const updated = (await updateResponse.json()) as {
      id: number;
      products: CartPayload["products"];
    };
    expect(updated.id).toBe(created.id);
    expect(updated.products).toEqual(updatePayload.products);

    const deleteResponse = await request.delete(
      buildApiUrl(BASE_URL, Routes.DELETE_CART, { id: created.id }),
    );
    expect(deleteResponse.status()).toBe(200);
  });
});
