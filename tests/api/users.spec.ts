import { test, expect } from "@playwright/test";
import dotenv from "dotenv";
import { Routes } from "../../api/endpoints/routes";
import { DataProvider } from "../../utils/DataReader";
import { buildApiUrl } from "../../utils/apiHelpers";

dotenv.config();

type UserPayload = {
  email: string;
  username: string;
  password: string;
  name: {
    firstname: string;
    lastname: string;
  };
  address: {
    city: string;
    street: string;
    number: number;
    zipcode: string;
    geolocation: {
      lat: string;
      long: string;
    };
  };
  phone: string;
};

type User = UserPayload & {
  id: number;
};

type ApiPayloadData = {
  userCreate: UserPayload;
  userUpdate: UserPayload;
};

test.describe("FakeStore Users API Tests", () => {
  const BASE_URL = process.env.API_BASE_URL ?? Routes.BASE_URL;
  const USER_ID = Number(process.env.USER_ID ?? "1");
  const LIMIT = Number(process.env.LIMIT ?? "3");
  const payloadData = DataProvider.readJson(
    "testdata/fakestore_api_payloads.json",
  ) as ApiPayloadData;

  test("GET - All users @master @sanity @api", async ({ request }) => {
    const response = await request.get(buildApiUrl(BASE_URL, Routes.GET_ALL_USERS));
    expect(response.status()).toBe(200);

    const body = (await response.json()) as User[];
    expect(Array.isArray(body)).toBeTruthy();
    expect(body.length).toBeGreaterThan(0);
  });

  test("GET - User by ID @master @sanity @api", async ({ request }) => {
    const response = await request.get(
      buildApiUrl(BASE_URL, Routes.GET_USER_BY_ID, { id: USER_ID }),
    );
    expect(response.status()).toBe(200);

    const body = (await response.json()) as User;
    expect(body.id).toBe(USER_ID);
  });

  test("GET - Users with limit @master @sanity @api", async ({ request }) => {
    const response = await request.get(
      buildApiUrl(BASE_URL, Routes.GET_USERS_WITH_LIMIT, { limit: LIMIT }),
    );
    expect(response.status()).toBe(200);

    const body = (await response.json()) as User[];
    expect(Array.isArray(body)).toBeTruthy();
    expect(body).toHaveLength(LIMIT);
  });

  test("GET - Users sorted ascending @master @regression @api", async ({ request }) => {
    const response = await request.get(
      buildApiUrl(BASE_URL, Routes.GET_USERS_SORTED, { order: "asc" }),
    );
    expect(response.status()).toBe(200);

    const body = (await response.json()) as User[];
    const ids = body.map((user) => user.id);
    expect(ids).toEqual([...ids].sort((a, b) => a - b));
  });

  test("GET - Users sorted descending @master @regression @api", async ({ request }) => {
    const response = await request.get(
      buildApiUrl(BASE_URL, Routes.GET_USERS_SORTED, { order: "desc" }),
    );
    expect(response.status()).toBe(200);

    const body = (await response.json()) as User[];
    const ids = body.map((user) => user.id);
    expect(ids).toEqual([...ids].sort((a, b) => b - a));
  });

  test("POST - Create user @master @regression @api", async ({ request }) => {
    const payload = payloadData.userCreate;
    const response = await request.post(
      buildApiUrl(BASE_URL, Routes.CREATE_USER),
      { data: payload },
    );
    expect(response.status()).toBe(201);

    const body = (await response.json()) as User;
    expect(typeof body.id).toBe("number");
    expect(Object.keys(body)).toEqual(["id"]);
  });

  test("PUT - Update user @master @regression @api", async ({ request }) => {
    const payload = payloadData.userUpdate;
    const response = await request.put(
      buildApiUrl(BASE_URL, Routes.UPDATE_USER, { id: USER_ID }),
      { data: payload },
    );
    expect(response.status()).toBe(200);

    const body = (await response.json()) as User;
    expect(body).toMatchObject(payload);
  });

  test("DELETE - Delete user @master @regression @api", async ({ request }) => {
    const response = await request.delete(
      buildApiUrl(BASE_URL, Routes.DELETE_USER, { id: USER_ID }),
    );
    expect(response.status()).toBe(200);

    const body = (await response.json()) as User;
    expect(body.id).toBe(USER_ID);
  });
});
