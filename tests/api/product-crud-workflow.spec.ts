import { test, expect } from "@playwright/test";
import dotenv from "dotenv";
import { Routes } from "../../api/endpoints/routes";
import { DataProvider } from "../../utils/DataReader";
import { buildApiUrl } from "../../utils/apiHelpers";

dotenv.config();

type ApiPayloadData = {
  productCreate: Record<string, unknown>;
  productUpdate: Record<string, unknown>;
};

test.describe.serial("FakeStore Product CRUD API Workflow", () => {
  const BASE_URL = process.env.API_BASE_URL ?? Routes.BASE_URL;
  const payloadData = DataProvider.readJson(
    "testdata/fakestore_api_payloads.json",
  ) as ApiPayloadData;

  test("POST/PUT/DELETE - Product CRUD workflow @master @end-to-end @api", async ({ request }) => {
    const createResponse = await request.post(
      buildApiUrl(BASE_URL, Routes.CREATE_PRODUCT),
      { data: payloadData.productCreate },
    );
    expect(createResponse.status()).toBe(201);
    const created = (await createResponse.json()) as { id: number };
    expect(typeof created.id).toBe("number");

    const updateResponse = await request.put(
      buildApiUrl(BASE_URL, Routes.UPDATE_PRODUCT, { id: created.id }),
      { data: payloadData.productUpdate },
    );
    expect(updateResponse.status()).toBe(200);
    const updated = await updateResponse.json();
    expect(updated).toMatchObject(payloadData.productUpdate);

    const deleteResponse = await request.delete(
      buildApiUrl(BASE_URL, Routes.DELETE_PRODUCT, { id: created.id }),
    );
    expect(deleteResponse.status()).toBe(200);
  });
});
