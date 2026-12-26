import { Auth, YMAuthError } from "../auth.js";
import { testHtml } from "./html.js";
import { createMockServer } from "./server.js";
import { test, describe, expect } from "vitest";

describe(Auth.name, () => {
  test("Instance", () => {
    const auth = new Auth({ clientId: "1213", redirectUrl: "https://example.com" });

    expect(auth.fetchOptions).toEqual({});
    expect(auth.clientSecret).toBeUndefined();
    expect(auth.baseURL).toBe("https://yoomoney.ru/oauth");
    testHtml(auth.getAuthForm(["account-info", "operation-history"]), {
      client_id: "1213",
      response_type: "code",
      redirect_uri: "https://example.com",
      scope: "account-info operation-history"
    });

    const url = new URL(auth.getAuthUrl(["account-info", "operation-history"]));

    expect(url.searchParams.get("client_id")).toBe("1213");
    expect(url.searchParams.get("response_type")).toBe("code");
    expect(url.searchParams.get("redirect_uri")).toBe("https://example.com");
    expect(url.searchParams.get("scope")).toBe("account-info operation-history");
  });

  test("Instance name", async () => {
    const server = await createMockServer();
    const auth = new Auth({
      clientId: "1213",
      redirectUrl: "https://example.com",
      clientSecret: "2323232",
      baseURL: server.url
    });

    expect(auth.fetchOptions).toEqual({});
    expect(auth.clientSecret).toBe("2323232");
    expect(auth.baseURL).toBe(server.url);
    testHtml(auth.getAuthForm(["account-info", "operation-history"], "1"), {
      client_id: "1213",
      response_type: "code",
      redirect_uri: "https://example.com",
      scope: "account-info operation-history",
      instance_name: "1"
    });

    const url = new URL(auth.getAuthUrl(["account-info", "operation-history"], "1"));

    expect(url.searchParams.get("client_id")).toBe("1213");
    expect(url.searchParams.get("response_type")).toBe("code");
    expect(url.searchParams.get("redirect_uri")).toBe("https://example.com");
    expect(url.searchParams.get("scope")).toBe("account-info operation-history");
    expect(url.searchParams.get("instance_name")).toBe("1");

    enum Code {
      SUCCESS = "1",
      FAIL = "2"
    }

    server.app.post("/token", (request, response) => {
      if (request.body.code === Code.FAIL) {
        response.status(500).json({ error: "error" }).end();
        return;
      }

      response.json({ access_token: "123" }).end();
      return;
    });

    const token = await auth.exchangeCode2Token(Code.SUCCESS);
    expect(token).toBe("123");

    const failure = auth.exchangeCode2Token(Code.FAIL);
    await expect(failure).rejects.toBeInstanceOf(YMAuthError);
    await expect(failure).rejects.toThrow("API returned error: error");
  });
});

test("OAuth scope with quoted parameters survives form serialization", () => {
  const auth = new Auth({
    clientId: "client",
    redirectUrl: "https://example.com/?a=1&b=2"
  });
  testHtml(auth.getAuthForm(['payment.to-account("4100")']), {
    scope: "payment.to-account(&quot;4100&quot;)",
    redirect_uri: "https://example.com/?a=1&amp;b=2"
  });
});

test.each([undefined, "secret"])(
  "Token request with client_secret=%s",
  async (secret) => {
    const { app, url } = await createMockServer();
    const redirect = "https://example.com/callback";
    const auth = new Auth({
      clientId: "client",
      redirectUrl: redirect,
      clientSecret: secret,
      baseURL: url
    });
    let body;
    app.post("/token", (req, res) => {
      body = req.body;
      res.json({ access_token: "token" });
    });
    expect(await auth.exchangeCode2Token("a+b")).toBe("token");
    expect(body).toEqual({
      code: "a+b",
      client_id: "client",
      grant_type: "authorization_code",
      redirect_uri: redirect,
      ...(secret && { client_secret: secret })
    });
  }
);

test("OAuth uses fetch options and rejects an empty token response", async () => {
  const { app, url } = await createMockServer();
  app.post("/token", (req, res) => {
    if (req.get("x-test") === "sent") res.end();
    else res.json({ access_token: "unexpected" });
  });
  const auth = new Auth({
    clientId: "client",
    redirectUrl: "https://example.com",
    baseURL: url,
    headers: [["X-Test", "sent"]]
  });
  await expect(auth.exchangeCode2Token("code")).rejects.toMatchObject({
    code: "invalid_response"
  });
});
