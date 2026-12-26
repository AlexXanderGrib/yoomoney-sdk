import type { ErrorRequestHandler } from "express";
import { expect, test } from "vitest";
import {
  NotificationChecker,
  YMNotificationError,
  type NotificationDTO
} from "../notifications.js";
import { createMockServer } from "./server.js";

// Published test vector, including the historical sha1_hash field in the HMAC.
// https://yoomoney.ru/docs/payment-buttons/using-api/notifications
const notification = {
  notification_type: "p2p-incoming",
  operation_id: "441361714955017004",
  amount: "98.00",
  withdraw_amount: "100.00",
  currency: "643",
  datetime: "2013-12-26T08:28:34Z",
  sender: "41000000000",
  codepro: "false",
  label: "ML23045",
  unaccepted: "false",
  sha1_hash: "ac13833bd6ba9eff1fa9e4bed76f3d6ebb57f6c0",
  sign: "a452af731650e2c5b39abcdc7c28dd27db7b3b654c2230ad2c386e64afb98605"
};

const card = {
  notification_type: "card-incoming",
  operation_id: notification.operation_id,
  amount: "98.00",
  withdraw_amount: "100.00",
  currency: "643",
  datetime: notification.datetime,
  sender: "",
  codepro: "false",
  label: "Заказ №5 + &!'()*~",
  unaccepted: "false",
  test_notification: "true",
  sign: "23a3cf14540df4e301afa61f2613ed8e719a7cec5ec558b164dd56ed659e14ba"
};

const checker = new NotificationChecker("secret123");

test("YooMoney's reference signature", async () => {
  expect(await checker.check(notification)).toMatchObject({
    amount: 98,
    withdraw_amount: 100,
    test_notification: false
  });
});

test("Rejects missing, malformed or mismatched signatures and duplicate fields", async () => {
  const { sign, ...unsigned } = notification;
  for (const fields of [
    unsigned,
    { ...notification, sign: sign.slice(1) },
    { ...notification, sign: sign + "00" },
    { ...notification, amount: "1.00" },
    { ...notification, unknown: "extra" },
    { ...notification, sha1_hash: "changed" }
  ])
    await expect(checker.check(fields)).rejects.toThrow(YMNotificationError);
  // @ts-expect-error Repeated form fields are arrays in Express.
  await expect(checker.check({ ...card, label: [card.label] })).rejects.toThrow(
    YMNotificationError
  );
});

test.each([true, false])("Express notifications with memo=%s", async (memo) => {
  const { app, url } = await createMockServer();
  const received: NotificationDTO[] = [];
  app.post(
    "/notify",
    checker.middleware({ memo }, (request, _response, next) => {
      received.push(request.body);
      next();
    }),
    (_request, response) => response.sendStatus(200)
  );

  for (const fields of [card, card, notification]) {
    const response = await fetch(`${url}/notify`, {
      method: "POST",
      body: new URLSearchParams(fields)
    });
    expect(response.status).toBe(200);
  }
  expect(received).toHaveLength(memo ? 2 : 3);
  expect(received[0]).toMatchObject({
    amount: 98,
    codepro: false,
    test_notification: true,
    sender: "",
    label: card.label
  });
});

test("Raw form body is checked on every delivery, even for a known signature", async () => {
  const { app, url } = await createMockServer(false);
  const labels: string[] = [];
  app.post(
    "/notify",
    checker.middleware({}, (req, res) => {
      labels.push(req.body.label);
      res.sendStatus(200);
    })
  );
  const handleError: ErrorRequestHandler = (error, _req, res, next) => {
    if (error instanceof YMNotificationError) res.sendStatus(400);
    else next(error);
  };
  app.use(handleError);
  const send = (fields: Record<string, string>) =>
    fetch(`${url}/notify`, {
      method: "POST",
      body: new URLSearchParams(fields)
    });
  expect((await send(card)).status).toBe(200);
  expect((await send(card)).status).toBe(200);
  expect((await send({ ...card, amount: "1.00" })).status).toBe(400);
  expect(labels).toEqual([card.label]);
});

test("Web requests preserve empty values and reject duplicate fields", async () => {
  const body = new URLSearchParams(card);
  expect((await checker.check(body)).sender).toBe("");
  body.append("amount", card.amount);
  await expect(checker.check(body)).rejects.toThrow(YMNotificationError);
});

// The wallet's "Test" button omits withdraw_amount and unaccepted.
// Synthetic values, signed with the public example secret.
test("Wallet test deliveries can omit the sender's amount", async () => {
  const fields = {
    notification_type: "p2p-incoming",
    bill_id: "",
    amount: "1.00",
    datetime: "2026-01-01T12:00:00Z",
    codepro: "false",
    sender: "41000000000",
    test_notification: "true",
    operation_label: "",
    operation_id: "12345",
    currency: "643",
    label: "",
    sign: "342d4ad2c56855cd24ed16606b7a7ad91ed833115b78282de201d11b7b7f4d00"
  };
  const checked = await checker.check(new URLSearchParams(fields));
  expect(checked).toMatchObject({
    test_notification: true,
    amount: 1,
    unaccepted: false
  });
  expect(checked).not.toHaveProperty("withdraw_amount");
  await expect(
    checker.check({
      ...fields,
      test_notification: "false",
      sign: "3ea7d7f8945d4564f00939dd461c3ea04f821b849f264a901f9b54318944ede5"
    })
  ).rejects.toThrow("Invalid notification parameters");
  await expect(
    checker.check({
      ...fields,
      withdraw_amount: "bad",
      sign: "fe506d51cbbd1da394144298bd84b9ca89ba00f8d0e5acc9e029c58d4e45975c"
    })
  ).rejects.toThrow("Invalid notification parameters");
});

test("Concurrent repeats wait for the first handler before acknowledging", async () => {
  const { app, url } = await createMockServer();
  let handled = 0;
  app.post(
    "/notify",
    checker.middleware({}, async (_req, res) => {
      handled++;
      await new Promise((resolve) => setTimeout(resolve, 30));
      res.sendStatus(200);
    })
  );
  const deliver = () =>
    fetch(url + "/notify", { method: "POST", body: new URLSearchParams(card) });
  const responses = await Promise.all([deliver(), deliver(), deliver()]);
  expect(responses.map((r) => r.status)).toEqual([200, 200, 200]);
  expect(handled).toBe(1);
});

test("A failed Express handler or downstream response can be retried", async () => {
  const { app, url } = await createMockServer();
  let handled = 0;
  app.post(
    "/notify",
    checker.middleware({}, (_req, _res, next) => {
      handled++;
      if (handled === 1) return next(new Error("retry"));
      next();
    }),
    (_req, res) => res.sendStatus(handled === 2 ? 503 : 200)
  );
  const handleError: ErrorRequestHandler = (err, _req, res, next) => {
    if (err.message === "retry") res.sendStatus(500);
    else next(err);
  };
  app.use(handleError);
  const statuses = [];
  for (let i = 0; i < 4; i++) {
    const r = await fetch(url + "/notify", {
      method: "POST",
      body: new URLSearchParams(card)
    });
    statuses.push(r.status);
  }
  expect(statuses).toEqual([500, 503, 200, 200]);
  expect(handled).toBe(3);
});
