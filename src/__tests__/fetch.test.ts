import { getEventListeners } from "node:events";
import { afterEach, expect, test, vi } from "vitest";
import { API, Auth } from "../index.js";
import { createMockServer } from "./server.js";

afterEach(() => {
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
});

test("Clients remove only trailing slashes from the base URL", () => {
  const path = "https://example.com/" + "/".repeat(10_000) + "wallet";
  const baseURL = path + "///";
  expect(new API({ token: "test", baseURL }).baseURL).toBe(path);
  expect(
    new Auth({ clientId: "client", redirectUrl: "https://example.com", baseURL })
      .baseURL
  ).toBe(path);
});

test("Client defaults and one-off options merge without leaking into the next call", async () => {
  const { app, url } = await createMockServer();
  app.post("/wallet/operation-history", (req, res) =>
    res.json({
      id: req.get("x-id"),
      extra: req.get("x-extra"),
      params: req.body
    })
  );
  const api = new API({
    token: "test",
    baseURL: url + "/wallet///",
    headers: { "X-Id": "original", "X-Extra": "client" }
  });
  const params = { records: 1 };
  await expect(
    api.operationHistory(params, { headers: [["x-id", "once"]] })
  ).resolves.toEqual({
    id: "once",
    extra: "client",
    params: { records: "1" }
  });
  await expect(api.call("/operation-history", params)).resolves.toMatchObject({
    id: "original"
  });
});

test("Every request gets a fresh deadline, including after a timeout", async () => {
  const deadlines: AbortController[] = [];
  const timeout = vi.spyOn(AbortSignal, "timeout").mockImplementation(() => {
    const controller = new AbortController();
    deadlines.push(controller);
    return controller.signal;
  });
  const { app, url } = await createMockServer();
  app.post("/account-info", (_req, res) => res.json({ account: "ok" }));
  const api = new API({ token: "test", baseURL: url, timeout: 5000 });
  expect(timeout).not.toHaveBeenCalled();
  const slow = api.accountInfo();
  const other = api.accountInfo({ timeout: 1000 });
  deadlines[0].abort(new DOMException("Timed out", "TimeoutError"));
  await expect(slow).rejects.toMatchObject({ name: "TimeoutError" });
  await expect(other).resolves.toEqual({ account: "ok" });
  await expect(api.accountInfo()).resolves.toEqual({ account: "ok" });
  expect(timeout.mock.calls).toEqual([[5000], [1000], [5000]]);
});

test.each([true, false])(
  "Timeout and signal race with AbortSignal.any available=%s",
  async (native) => {
    const { app, url } = await createMockServer();
    app.post("/oauth/token", (_req, res) => res.json({ access_token: "ok" }));
    app.post("/account-info", (_req, res) => res.end());
    const controller = new AbortController();
    const { signal } = controller;
    const any = vi.spyOn(AbortSignal, "any");
    if (!native)
      vi.stubGlobal("AbortSignal", {
        timeout: AbortSignal.timeout.bind(AbortSignal)
      });
    const auth = new Auth({
      clientId: "client",
      redirectUrl: "https://example.com",
      baseURL: url + "/oauth/",
      signal
    });
    expect(new URL(auth.getAuthUrl([])).pathname).toBe("/oauth/authorize");
    expect(auth.getAuthForm([])).toContain('action="' + url + '/oauth/authorize"');
    await expect(auth.exchangeCode2Token("test", { timeout: 5000 })).resolves.toBe(
      "ok"
    );
    if (native) expect(any).toHaveBeenCalledWith([signal, expect.any(AbortSignal)]);
    else expect(getEventListeners(signal, "abort")).toHaveLength(0);

    const api = new API({ token: "test", baseURL: url, timeout: 5000 });
    const pending = api.accountInfo({ signal });
    controller.abort(new Error("client cancelled"));
    await expect(pending).rejects.toThrow("client cancelled");
    await expect(api.accountInfo({ signal })).rejects.toThrow("client cancelled");
    if (!native) expect(getEventListeners(signal, "abort")).toHaveLength(0);
  }
);

test.each([true, false])(
  "The deadline wins while the external signal remains active, native=%s",
  async (native) => {
    const { app, url } = await createMockServer();
    app.post("/operation-details", (_req, res) => {
      const timer = setTimeout(() => res.json({}), 1000);
      res.on("close", () => clearTimeout(timer));
    });
    if (!native)
      vi.stubGlobal("AbortSignal", {
        timeout: AbortSignal.timeout.bind(AbortSignal)
      });
    const { signal } = new AbortController();
    const api = new API({ token: "test", baseURL: url, signal });
    await expect(
      api.operationDetails({ operation_id: "1" }, { timeout: 20 })
    ).rejects.toMatchObject({ name: "TimeoutError" });
    expect(signal.aborted).toBe(false);
    if (!native) expect(getEventListeners(signal, "abort")).toHaveLength(0);
  }
);

test("Constructors reject positional credentials and keep credentials out of fetch options", () => {
  // @ts-expect-error v3 requires a single options object.
  expect(() => new API("token")).toThrow(TypeError);
  // @ts-expect-error v3 requires a single options object.
  expect(() => new Auth("client", "https://example.com")).toThrow(TypeError);
  const api = new API({ token: "token", timeout: 1000 });
  const auth = new Auth({
    clientId: "client",
    redirectUrl: "https://example.com",
    clientSecret: "secret",
    timeout: 1000
  });
  expect(api.fetchOptions).toEqual({ timeout: 1000 });
  expect(auth.fetchOptions).toEqual({ timeout: 1000 });
});
