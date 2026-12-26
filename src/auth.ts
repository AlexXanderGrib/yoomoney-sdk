import { postForm } from "./form.js";
import { type FetchOptions, post, trimTrailingSlashes } from "./fetch.js";

export type AuthScope =
  | "account-info"
  | "operation-history"
  | "operation-details"
  | "payment"
  | "payment-shop"
  | "payment-p2p"
  | "money-source"
  | (string & {});

export const AuthScope = {
  AccountInfo: "account-info",
  OperationHistory: "operation-history",
  OperationDetails: "operation-details",
  /** @deprecated В текущем перечне прав OAuth это разрешение отсутствует. */
  IncomingTransfers: "incoming-transfers",
  Payment: "payment",
  PaymentShop: "payment-shop",
  PaymentP2P: "payment-p2p",
  MoneySource: "money-source"
} as const satisfies Record<string, AuthScope>;

/**
 * Ошибка в процессе авторизации
 * @class YMAuthError
 */
export class YMAuthError extends Error {
  /**
   *
   * @param {string} code Код ошибки
   */
  constructor(public code: string) {
    super(`API returned error: ${code}`);
    this.name = "YMAuthError";
  }
}

/** Настройки авторизации и параметры запроса токена по умолчанию. */
export type AuthOptions = FetchOptions & {
  /** ID приложения. */
  clientId: string;
  /** URL перенаправления. */
  redirectUrl: string;
  /** Секрет приложения. */
  clientSecret?: string;
  /** Базовый URL авторизации. По умолчанию `https://yoomoney.ru/oauth`. */
  baseURL?: string;
};

/**
 * Реализует всё необходимое для [авторизации через YooMoney](https://yoomoney.ru/docs/wallet/using-api/authorization/basics)
 *
 * @see {@link https://yoomoney.ru/docs/wallet/using-api/authorization/basics|Описание протокола}
 * @class Auth
 */
export class Auth {
  clientId: string;
  redirectUrl: string;
  readonly baseURL: string;
  readonly clientSecret?: string;
  readonly fetchOptions: FetchOptions;

  constructor(options: AuthOptions) {
    const {
      clientId,
      redirectUrl,
      baseURL = "https://yoomoney.ru/oauth",
      clientSecret,
      ...fetchOptions
    } = options;
    if (
      typeof clientId !== "string" ||
      !clientId ||
      typeof redirectUrl !== "string" ||
      !redirectUrl
    )
      throw new TypeError(
        "Use new Auth({ clientId, redirectUrl }) with non-empty values"
      );
    this.clientId = clientId;
    this.redirectUrl = redirectUrl;
    this.baseURL = trimTrailingSlashes(baseURL);
    this.clientSecret = clientSecret;
    this.fetchOptions = fetchOptions;
  }

  /**
   * Генерирует html-форму перенаправления пользователя на авторизацию
   *
   * @param {AuthScope[]} scope
   * @param {string=} instanceName
   * @return {string}
   */
  getAuthForm(scope: AuthScope[], instanceName?: string): string {
    return postForm(`${this.baseURL}/authorize`, {
      client_id: this.clientId,
      response_type: "code",
      redirect_uri: this.redirectUrl,
      scope: scope.join(" "),
      instance_name: instanceName
    });
  }

  /**
   * Генерирует URL для перенаправления пользователя на авторизацию
   *
   * @param {AuthScope[]} scope
   * @param {string=} instanceName
   * @return {string}
   */
  getAuthUrl(scope: AuthScope[], instanceName?: string): string {
    const url = new URL(`${this.baseURL}/authorize`);

    url.searchParams.set("client_id", this.clientId);
    url.searchParams.set("response_type", "code");
    url.searchParams.set("redirect_uri", this.redirectUrl);
    url.searchParams.set("scope", scope.join(" "));

    if (instanceName) {
      url.searchParams.set("instance_name", instanceName);
    }

    return url.toString();
  }

  /**
   * Обменивает временный токен на постоянный токен авторизации
   *
   * @throws {YMAuthError}
   * @param {string} code Временный токен (authorization code)
   * @param options Настройки этого запроса.
   * @return {Promise<string>} Токен авторизации
   */
  async exchangeCode2Token(code: string, options?: FetchOptions): Promise<string> {
    const json = await post(
      `${this.baseURL}/token`,
      {
        code,
        client_id: this.clientId,
        grant_type: "authorization_code",
        redirect_uri: this.redirectUrl,
        ...(this.clientSecret && { client_secret: this.clientSecret })
      },
      this.fetchOptions,
      options
    );

    if (json?.error) throw new YMAuthError(json.error);

    if (!json?.access_token) throw new YMAuthError("invalid_response");
    return json.access_token;
  }
}
