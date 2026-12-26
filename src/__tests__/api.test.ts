import { Auth } from "../auth.js";
import { describe, expect, test } from "vitest";
import pkg from "../../package.json" with { type: "json" };
import { API, YMApiError, YMApiVoidResponseError } from "../api.js";

import { createMockServer } from "./server.js";

describe(API.name, () => {
  test("Default settings", () => {
    const api = new API({ token: "test-token" });
    expect(api.fetchOptions).toEqual({});
    expect(api.token).toBe("test-token");
    expect(api.baseURL).toBe("https://yoomoney.ru/api");
  });

  test("Account info sends a bearer token and the SDK user agent", async () => {
    const { app, url } = await createMockServer();
    app.post("/account-info", (request, response) => {
      response.json({
        account: "test-wallet",
        authorization: request.get("authorization"),
        userAgent: request.get("user-agent")
      });
    });

    await expect(
      new API({ token: "test-token", baseURL: url }).accountInfo()
    ).resolves.toEqual({
      account: "test-wallet",
      authorization: "Bearer test-token",
      userAgent: `${pkg.name}/${pkg.version} (+https://npmjs.com/package/${pkg.name})`
    });
  });

  test("Operation history and details use URL-encoded parameters", async () => {
    const { app, url } = await createMockServer();
    const api = new API({ token: "test-token", baseURL: url });
    const operation = { operation_id: "test+id", amount: 1, title: "Test" };
    app.post("/operation-history", (request, response) => {
      response.json({ operations: [operation], parameters: request.body });
    });
    app.post("/operation-details", (request, response) => {
      response.json(request.body);
    });

    await expect(
      api.operationHistory({ records: 1, details: true })
    ).resolves.toEqual({
      operations: [operation],
      parameters: { records: "1", details: "true" }
    });
    const parameters = { operation_id: operation.operation_id };
    await expect(api.operationDetails(parameters)).resolves.toEqual(parameters);
  });

  test("API errors preserve the response and error code", async () => {
    const { app, url } = await createMockServer();
    const error = { error: "illegal_param_operation_id" };
    app.post("/operation-details", (_request, response) => {
      response.status(400).json(error);
    });

    const result = new API({ token: "test-token", baseURL: url }).operationDetails({
      operation_id: "0"
    });
    await expect(result).rejects.toBeInstanceOf(YMApiError);
    await expect(result).rejects.toMatchObject({
      code: error.error,
      message: `API returned error code: ${error.error}`,
      response: error
    });
  });

  test("An empty response indicates insufficient permissions", async () => {
    const { app, url } = await createMockServer();
    app.post("/account-info", (_request, response) => {
      response.end();
    });

    await expect(
      new API({ token: "test-token", baseURL: url }).accountInfo()
    ).rejects.toBeInstanceOf(YMApiVoidResponseError);
  });
});

test("Legacy transfer rejection never calls the acceptance endpoint", async () => {
  const { app, url } = await createMockServer();
  const calls: string[] = [];
  app.post(
    ["/incoming-transfer-accept", "/incoming-transfer-reject"],
    (req, res) => {
      calls.push(req.path);
      res.json({ status: "success", ...req.body });
    }
  );
  const api = new API({ token: "test", baseURL: url });
  const params = { operation_id: "legacy" };
  await expect(api.incomingTransferReject(params)).resolves.toMatchObject(params);
  expect(calls).toEqual(["/incoming-transfer-reject"]);
  await api.incomingTransferAccept(params);
  expect(calls[1]).toBe("/incoming-transfer-accept");
});

test("P2P request and payment confirmation use distinct form parameters", async () => {
  const { app, url } = await createMockServer();
  app.post("/request-payment", (req, res) =>
    res.json({ request_id: "id", fields: req.body })
  );
  app.post("/process-payment", (req, res) =>
    res.json({ status: "in_progress", next_retry: 500, fields: req.body })
  );
  const api = new API({ token: "test", baseURL: url });
  const params = {
    pattern_id: "p2p",
    to: "79219990099",
    identifier_type: "phone",
    amount_due: 12.5,
    label: "Заказ + 1"
  } as const;
  const payment = await api.requestPayment(params);
  expect(payment.fields).toEqual({ ...params, amount_due: "12.5" });
  const confirmation = { request_id: payment.request_id, money_source: "wallet" };
  await expect(api.processPayment(confirmation)).resolves.toEqual({
    status: "in_progress",
    next_retry: 500,
    fields: confirmation
  });
});

test("OAuth error in the WWW-Authenticate header with an empty response body", async () => {
  const { app, url } = await createMockServer();
  app.post("/account-info", (_req, res) =>
    res
      .status(401)
      .set(
        "WWW-Authenticate",
        'Bearer error="invalid_token", error_description="Expired"'
      )
      .end()
  );
  await expect(
    new API({ token: "test", baseURL: url }).accountInfo()
  ).rejects.toMatchObject({
    code: "invalid_token",
    response: { error_description: "Expired" }
  });
});

test("P2P rejects ambiguous amounts before sending the request", async () => {
  const { url } = await createMockServer();
  const api = new API({ token: "test", baseURL: url });
  const params = { pattern_id: "p2p", to: "4100" } as const;
  await expect(api.requestPayment(params)).rejects.toThrow("exactly one");
  await expect(
    // @ts-expect-error Both amounts are invalid even if supplied from JavaScript.
    api.requestPayment({ ...params, amount: 10, amount_due: 9 })
  ).rejects.toThrow("exactly one");
});

test("Fetch options preserve extra headers, repeated parameters and SDK credentials", async () => {
  const { app, url } = await createMockServer();
  app.post("/test", (req, res) =>
    res.json({
      extra: req.get("X-Test"),
      auth: req.get("authorization"),
      body: req.body
    })
  );
  const headers = new Headers({
    "X-Test": "extra",
    Authorization: "wrong",
    "content-type": "text/plain"
  });
  const api = new API({ token: "token", baseURL: url, headers });
  await expect(api.call("test", { a: ["a+b", "б в"], b: null })).resolves.toEqual({
    extra: "extra",
    auth: "Bearer token",
    body: { a: ["a+b", "б в"], b: "" }
  });
  expect(headers.get("authorization")).toBe("wrong");
  await expect(
    api.accountInfo({ signal: AbortSignal.abort() })
  ).rejects.toMatchObject({ name: "AbortError" });
});

test("HTTP errors without a YooMoney code retain their status", async () => {
  const { app, url } = await createMockServer();
  app.post("/account-info", (_req, res) => res.status(502).send("Bad gateway"));
  await expect(
    new API({ token: "token", baseURL: url }).accountInfo()
  ).rejects.toThrow("HTTP 502");
});

test("API and OAuth forward a platform dispatcher without wrapping it", async () => {
  const sentinel = new Error("dispatched");
  const dispatcher = {
    dispatch(): never {
      throw sentinel;
    }
  };
  const { url } = await createMockServer();
  const api = new API({ token: "test", baseURL: url, dispatcher });
  const auth = new Auth({
    clientId: "client",
    redirectUrl: "https://example.com",
    baseURL: url,
    dispatcher
  });
  await expect(api.accountInfo()).rejects.toMatchObject({ cause: sentinel });
  await expect(auth.exchangeCode2Token("code")).rejects.toMatchObject({
    cause: sentinel
  });
});

test("Redirects do not forward credentials by default", async () => {
  const { app, url } = await createMockServer();
  let forwarded = false;
  app.post("/account-info", (_req, res) => res.redirect(307, "/target"));
  app.post("/target", (_req, res) => {
    forwarded = true;
    res.json({});
  });
  await expect(
    new API({ token: "token", baseURL: url }).accountInfo()
  ).rejects.toThrow("HTTP 307");
  expect(forwarded).toBe(false);
});
