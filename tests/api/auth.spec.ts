import { test, expect } from "@playwright/test";
import dotenv from "dotenv";
import { Routes } from "../../api/endpoints/routes";
import { buildApiUrl } from "../../utils/apiHelpers";

dotenv.config({ override: true });

test.describe("FakeStore Authentication API Tests", () => {
  const BASE_URL = process.env.API_BASE_URL ?? Routes.BASE_URL;
  const USERNAME = process.env.USERNAME;
  const PASSWORD = process.env.PASSWORD;

  test("POST - Successful login @master @sanity @api", async ({ request }) => {
    if (!USERNAME || !PASSWORD) {
      throw new Error("USERNAME and PASSWORD must be configured in .env");
    }

    const response = await request.post(buildApiUrl(BASE_URL, Routes.AUTH_LOGIN), {
      data: { username: USERNAME, password: PASSWORD },
    });

    expect(response.status(), "Expected successful authentication").toBe(201);
    const body = (await response.json()) as { token?: unknown };
    expect(typeof body.token).toBe("string");
    expect((body.token as string).length).toBeGreaterThan(0);
  });

  test("POST - Invalid login @master @regression @api", async ({ request }) => {
    const response = await request.post(buildApiUrl(BASE_URL, Routes.AUTH_LOGIN), {
      data: { username: "invalid-user", password: "invalid-password" },
    });

    expect(response.status(), "Expected authentication failure").toBe(401);
    const body = await response.text();
    expect(body).toBe("username or password is incorrect");
  });
});
