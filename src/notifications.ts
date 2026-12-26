export type NotificationDTO = {
  /**
   * Для переводов из кошелька — `p2p-incoming`.
   *
   * Для переводов с произвольной карты — `card-incoming`.
   */
  notification_type: "p2p-incoming" | "card-incoming";

  /** Идентификатор операции в истории счета получателя. */
  operation_id: string;

  /** Сумма, которая зачислена на счет получателя. */
  amount: number;

  /** Сумма списания у отправителя. В тесте из настроек кошелька может отсутствовать. */
  withdraw_amount?: number;

  /** Код валюты — всегда `643` (рубль РФ согласно ISO 4217). */
  currency: "643";

  /** Дата и время совершения перевода. */
  datetime: string;

  /**
   * Для переводов из кошелька — номер кошелька отправителя.
   *
   * Для переводов с произвольной карты — параметр содержит пустую
   * строку.
   */
  sender: string;

  /**
   * Признак того, что перевод защищен кодом протекции. В ЮMoney больше нельзя делать переводы с кодом протекции, поэтому параметр всегда имеет значение `false`.
   */
  codepro: boolean;

  /**
   * Метка платежа. Если ее нет, параметр содержит пустую строку.
   */
  label: string;

  /** Подпись HMAC-SHA256 в шестнадцатеричном формате. */
  sign: string;

  /** @deprecated С 18 мая 2026 года для проверки уведомления требуется sign. */
  sha1_hash?: string;

  test_notification: boolean;

  /** Для новых переводов ЮMoney передаёт false. */
  unaccepted: boolean;

  /** Дополнительные поля для HTTPS из справочника API кошелька. */
  lastname?: string;
  firstname?: string;
  fathersname?: string;
  email?: string;
  phone?: string;
  city?: string;
  street?: string;
  building?: string;
  suite?: string;
  flat?: string;
  zip?: string;
};

/**
 * Ошибка проверки уведомления от YooMoney
 */
export class YMNotificationError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "YMNotificationError";
  }
}

// encodeURIComponent leaves these five characters unescaped, unlike RFC 3986.
function encodeValue(value: string): string {
  return encodeURIComponent(value).replace(
    /[!'()*]/g,
    (char) => "%" + char.charCodeAt(0).toString(16).toUpperCase()
  );
}

// Only the Express methods used by the legacy adapter are required.
type MiddlewareRequest<Body> = AsyncIterable<unknown> & {
  body: Body;
  setEncoding(encoding: "utf8"): unknown;
};

type MiddlewareResponse = {
  readonly statusCode: number;
  readonly writableFinished: boolean;
  readonly destroyed: boolean;
  once(event: "close", listener: () => void): unknown;
  sendStatus(code: number): unknown;
  status(code: number): MiddlewareResponse;
  send(body?: unknown): unknown;
  json(body: unknown): unknown;
};

type Next = (error?: unknown) => void;

function readFields(params: URLSearchParams): Record<string, string> {
  const fields: Record<string, string> = Object.create(null);
  for (const [key, value] of params) {
    if (key in fields) throw new YMNotificationError("Duplicate notification field");
    fields[key] = value;
  }
  return fields;
}

/**
 * Класс, который реализует [механизм проверки уведомлений от YooMoney](https://yoomoney.ru/docs/payment-buttons/using-api/notifications)
 *
 * @see {@link https://yoomoney.ru/docs/payment-buttons/using-api/notifications|Описание механизма}
 */
export class NotificationChecker {
  /**
   * Creates an instance of NotificationChecker.
   * @param {string} secret Секретное слово
   */
  constructor(private readonly secret: string) {}

  /**
   * Проверяет полученное уведомление и возвращает типизированную версию
   *
   * @throws {YMNotificationError} Если подпись или параметры уведомления некорректны
   * @param notification Поля формы или URLSearchParams из тела запроса.
   */
  async check(
    notification: Record<string, string> | URLSearchParams
  ): Promise<NotificationDTO> {
    const { sign, ...fields } =
      notification instanceof URLSearchParams
        ? readFields(notification)
        : notification;
    if (
      typeof sign !== "string" ||
      !/^[0-9a-f]{64}$/.test(sign) ||
      Object.values(fields).some((value) => typeof value !== "string")
    ) {
      throw new YMNotificationError("Invalid notification parameters");
    }

    const message = Object.keys(fields)
      .sort()
      .map((key) => `${key}=${encodeValue(fields[key])}`)
      .join("&");
    const encoder = new TextEncoder();
    const key = await crypto.subtle.importKey(
      "raw",
      encoder.encode(this.secret),
      { name: "HMAC", hash: "SHA-256" },
      false,
      ["verify"]
    );
    const signature = Uint8Array.from(sign.match(/../g)!, (byte) =>
      parseInt(byte, 16)
    );
    if (
      !(await crypto.subtle.verify("HMAC", key, signature, encoder.encode(message)))
    ) {
      throw new YMNotificationError("Notification signature mismatch");
    }

    const {
      notification_type,
      currency,
      operation_id,
      datetime,
      sender,
      label,
      withdraw_amount
    } = fields;
    const isTest = fields.test_notification === "true";
    if (
      (notification_type !== "p2p-incoming" &&
        notification_type !== "card-incoming") ||
      currency !== "643" ||
      !operation_id ||
      !datetime ||
      sender === undefined ||
      label === undefined ||
      !fields.amount ||
      !Number.isFinite(Number(fields.amount)) ||
      (withdraw_amount === undefined
        ? !isTest
        : !withdraw_amount.trim() || !Number.isFinite(Number(withdraw_amount)))
    ) {
      throw new YMNotificationError("Invalid notification parameters");
    }

    return {
      ...fields,
      sign,
      notification_type,
      currency,
      operation_id,
      datetime,
      sender,
      label,
      amount: Number(fields.amount),
      ...(withdraw_amount !== undefined && {
        withdraw_amount: Number(withdraw_amount)
      }),
      codepro: fields.codepro === "true",
      test_notification: isTest,
      unaccepted: fields.unaccepted === "true"
    };
  }

  /**
   * Проверяет подпись и записывает результат в `req.body`.
   * @deprecated Для новых интеграций можно вызвать {@link check} напрямую.
   * @param options При `memo: true` (по умолчанию) копии с той же подписью
   * ждут окончания первого запроса. После HTTP 200 этот экземпляр middleware
   * пропускает повторную обработку. При ошибке возможна повторная доставка.
   * Для постоянной защиты сохраняйте `operation_id` вместе с заказом.
   * @param actualHandler Обработчик проверенного уведомления.
   * @example
   * ```js
   * const checker = new NotificationChecker(process.env.YOOMONEY_SECRET);
   * app.post("/notify", checker.middleware({}, (req, res) => {
   *   console.log(req.body.operation_id);
   *   res.sendStatus(200);
   * }));
   * ```
   */
  middleware(
    options: { memo?: boolean } = {},
    actualHandler: (
      request: MiddlewareRequest<NotificationDTO>,
      response: MiddlewareResponse,
      next: Next
    ) => unknown = (_request, _response, next) => next()
  ) {
    const completed = new Set<string>();
    const pending = new Map<string, Promise<void>>();
    const { memo = true } = options;

    return async (
      request: MiddlewareRequest<Record<string, string> | undefined>,
      response: MiddlewareResponse,
      next: Next
    ) => {
      let notification: NotificationDTO;
      try {
        let body: Record<string, string> | URLSearchParams | undefined =
          request.body;
        if (body == null) {
          let text = "";
          request.setEncoding("utf8");
          for await (const chunk of request) text += chunk;
          body = new URLSearchParams(text);
        }
        notification = await this.check(body);
      } catch (error) {
        return next(error);
      }

      const checkedRequest = Object.assign(request, { body: notification });
      if (!memo) return actualHandler(checkedRequest, response, next);

      const key = notification.sign;
      while (pending.has(key)) await pending.get(key);
      if (response.destroyed) return;
      if (completed.has(key)) return response.sendStatus(200);

      // next() can return before downstream middleware finishes the response.
      let failed = false;
      pending.set(
        key,
        new Promise<void>((resolve) => {
          response.once("close", () => {
            if (
              !failed &&
              response.writableFinished &&
              response.statusCode === 200
            ) {
              completed.add(key);
            }
            pending.delete(key);
            resolve();
          });
        })
      );

      try {
        return await actualHandler(checkedRequest, response, (error) => {
          if (error) failed = true;
          next(error);
        });
      } catch (error) {
        failed = true;
        return next(error);
      }
    };
  }
}
