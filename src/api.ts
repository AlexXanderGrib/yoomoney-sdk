import type * as t from "./api.types.js";
import {
  type FetchOptions,
  post,
  trimTrailingSlashes,
  type QueryStringifiable
} from "./fetch.js";
import type { AnyRecord } from "./shared.types.js";

/**
 * Базовый класс для ошибок API
 * Напрямую не инстанциируется, но может использоваться для проверки instanceof
 */
export class YMError extends Error {
  constructor(message: string, options?: ErrorOptions) {
    super(message, options);
    this.name = "YMError";
  }
}

/**
 * Ошибка, которую выбрасывает API при ошибочном ответе от сервера
 */
export class YMApiError extends YMError {
  public code: string;

  /**
   * Объект ответа
   * @param {AnyRecord} response
   */
  constructor(public response: AnyRecord) {
    super(`API returned error code: ${response.error}`);
    this.code = response.error;
    this.name = "YMApiError";
  }
}

/**
 * Ошибка, если API возвращает пустую строку ответе
 * Скорее всего это связано с отсутствием прав токена
 *
 * @see https://github.com/AlexXanderGrib/yoomoney-sdk/issues/4
 */
export class YMApiVoidResponseError extends YMError {
  constructor() {
    super("YooMoney returned empty answer: method not allowed");
    this.name = "YMApiVoidResponseError";
  }
}

/** Настройки клиента API и параметры запросов по умолчанию. */
export type APIOptions = FetchOptions & {
  /** Токен авторизации пользователя. */
  token: string;
  /** Базовый URL методов кошелька. По умолчанию `https://yoomoney.ru/api`. */
  baseURL?: string;
};

/**
 * Имплементирует [основное API YooMoney](https://yoomoney.ru/docs/wallet)
 *
 * @see {@link https://yoomoney.ru/docs/wallet|Описание}
 * @class API
 */
export class API {
  token: string;
  readonly baseURL: string;
  readonly fetchOptions: FetchOptions;

  constructor(options: APIOptions) {
    const { token, baseURL = "https://yoomoney.ru/api", ...fetchOptions } = options;
    if (typeof token !== "string" || !token)
      throw new TypeError("Use new API({ token }) with a non-empty token");
    this.token = token;
    this.baseURL = trimTrailingSlashes(baseURL);
    this.fetchOptions = fetchOptions;
  }

  /**
   * Позволяет совершить вызов произвольного метода API
   *
   * @template T
   * @param {string} method Название метода
   * @param {QueryStringifiable} parameters Параметры метода
   *
   * @throws {YMApiError}
   * @throws {YMApiVoidResponseError}
   *
   * @param options Настройки этого запроса.
   * @return {Promise<T>}
   */
  async call<T = any>(
    method: string,
    parameters: QueryStringifiable,
    options?: FetchOptions
  ): Promise<T> {
    const data = await post(
      `${this.baseURL}/${method.replace(/^\/+/, "")}`,
      parameters,
      this.fetchOptions,
      options,
      `Bearer ${this.token}`
    );

    if (data?.error) throw new YMApiError(data);

    if (data == null || (typeof data === "string" && data.trim() === "")) {
      throw new YMApiVoidResponseError();
    }

    return data;
  }

  /**
   * Получение информации о состоянии счета пользователя.
   *
   * Требуемые права токена: `account-info`.
   *
   * @throws {YMApiError}
   * @throws {YMApiVoidResponseError}
   *
   * @param options Настройки этого запроса.
   * @return {Promise<t.AccountInfoResponse>}
   */
  async accountInfo(options?: FetchOptions): Promise<t.AccountInfoResponse> {
    return this.call("account-info", {}, options);
  }

  /**
   * Метод позволяет просматривать историю операций (полностью или частично) в постраничном режиме. Записи истории выдаются в обратном хронологическом порядке: от последних к более ранним.
   *
   * Требуемые права токена: `operation-history`.
   *
   * @throws {YMApiError}
   * @throws {YMApiVoidResponseError}
   *
   * @param {t.OperationHistoryParameters=} [parameters={}] Параметры вызова
   * @param options Настройки этого запроса.
   * @return {Promise<t.OperationHistoryResponse>}
   */
  async operationHistory(
    parameters: t.OperationHistoryParameters = {},
    options?: FetchOptions
  ): Promise<t.OperationHistoryResponse> {
    return this.call("operation-history", parameters, options);
  }

  /**
   * Позволяет получить детальную информацию об операции из истории.
   *
   * Требуемые права токена: `operation-details`.
   *
   * @throws {YMApiError}
   * @throws {YMApiVoidResponseError}
   *
   * @param {t.OperationDetailsParameters} parameters Параметры вызова
   * @param options Настройки этого запроса.
   * @return {Promise<t.Operation>}
   */
  async operationDetails(
    parameters: t.OperationDetailsParameters,
    options?: FetchOptions
  ): Promise<t.Operation> {
    return this.call("operation-details", parameters, options);
  }

  /**
   * Создание платежа, проверка параметров и возможности приема
   * платежа магазином или перевода средств на счет пользователя
   * ЮMoney.
   *
   * Требуемые права токена:
   * - для платежа в магазин: `payment.to-pattern`
   * («шаблон платежа») или `payment-shop`.
   *
   * - для перевода средств на счета других пользователей:
   *  `payment.to-account` («идентификатор получателя»,
   * «тип идентификатора») или `payment-p2p`.
   *
   * @throws {YMApiError}
   * @throws {YMApiVoidResponseError}
   *
   * @param {t.RequestPaymentParameters} parameters Параметры вызова
   * @param options Настройки этого запроса.
   * @return {Promise<t.RequestPaymentResponse>}
   */
  async requestPayment(
    parameters: t.RequestPaymentParameters,
    options?: FetchOptions
  ): Promise<t.RequestPaymentResponse> {
    if (
      parameters.pattern_id === "p2p" &&
      (parameters.amount == null) === (parameters.amount_due == null)
    ) {
      throw new TypeError(
        "P2P transfers require exactly one of amount or amount_due"
      );
    }
    return this.call("request-payment", parameters, options);
  }

  /**
   * Подтверждение платежа, ранее созданного методом
   * [request-payment](https://yoomoney.ru/docs/wallet/process-payments/request-payment).
   * Указание метода проведения платежа.
   *
   * @throws {YMApiError}
   * @throws {YMApiVoidResponseError}
   *
   * @param {t.ProcessPaymentParameters} parameters Параметры вызова
   * @param options Настройки этого запроса.
   * @return {Promise<t.ProcessPaymentResponse>}
   */
  async processPayment(
    parameters: t.ProcessPaymentParameters,
    options?: FetchOptions
  ): Promise<t.ProcessPaymentResponse> {
    return this.call("process-payment", parameters, options);
  }

  /** @deprecated Приём защищённых переводов отсутствует в текущей документации ЮMoney. */
  async incomingTransferAccept(
    parameters: t.IncomingTransferAcceptParameters,
    options?: FetchOptions
  ): Promise<t.IncomingTransferAcceptResponse> {
    return this.call("incoming-transfer-accept", parameters, options);
  }

  /** @deprecated Отклонение защищённых переводов отсутствует в текущей документации ЮMoney. */
  async incomingTransferReject(
    parameters: t.IncomingTransferRejectParameters,
    options?: FetchOptions
  ): Promise<t.IncomingTransferRejectResponse> {
    return this.call("incoming-transfer-reject", parameters, options);
  }
}
