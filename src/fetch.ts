import pkg from "../package.json" with { type: "json" };

export type QueryStringifiable = Record<
  string,
  | string
  | number
  | boolean
  | readonly string[]
  | readonly number[]
  | readonly boolean[]
  | null
  | undefined
>;

/**
 * Параметры встроенного fetch. Метод, тело формы и заголовок авторизации
 * API задаёт SDK. Поддержка dispatcher зависит от реализации fetch.
 */
export type FetchOptions = Omit<RequestInit, "method" | "body" | "dispatcher"> & {
  /** Таймаут в миллисекундах. Отсчёт начинается заново для каждого запроса. */
  timeout?: number;
  /** Совместимый с Undici объект. SDK передаёт его без изменений. */
  dispatcher?: { dispatch(...args: never[]): boolean };
};

export function trimTrailingSlashes(baseURL: string): string {
  let end = baseURL.length;
  while (end > 0 && baseURL[end - 1] === "/") end--;
  return baseURL.slice(0, end);
}

function requestSignal(signal?: AbortSignal | null, timeout?: number) {
  if (timeout === undefined || signal?.aborted) return { signal };

  const deadline = AbortSignal.timeout(timeout);
  if (!signal) return { signal: deadline };
  if (typeof AbortSignal.any === "function") {
    return { signal: AbortSignal.any([signal, deadline]) };
  }

  const controller = new AbortController();
  const cancel = () => controller.abort(signal.reason);
  const expire = () => controller.abort(deadline.reason);
  signal.addEventListener("abort", cancel);
  deadline.addEventListener("abort", expire);
  return {
    signal: controller.signal,
    cleanup() {
      signal.removeEventListener("abort", cancel);
      deadline.removeEventListener("abort", expire);
    }
  };
}

export async function post(
  url: string,
  parameters: QueryStringifiable,
  defaults: FetchOptions,
  options?: FetchOptions,
  authorization?: string
): Promise<any> {
  const body = new URLSearchParams();
  for (const [key, value] of Object.entries(parameters)) {
    for (const item of Array.isArray(value) ? value : [value]) {
      body.append(key, String(item ?? ""));
    }
  }

  const headers = new Headers(defaults.headers);
  if (options?.headers) {
    new Headers(options.headers).forEach((value, name) => headers.set(name, value));
  }
  headers.set("Content-Type", "application/x-www-form-urlencoded");
  headers.set("Accept", "application/json");
  headers.set(
    "User-Agent",
    `${pkg.name}/${pkg.version} (+https://npmjs.com/package/${pkg.name})`
  );
  if (authorization) headers.set("Authorization", authorization);

  const { timeout, signal, ...init } = { ...defaults, ...options };
  const request = requestSignal(signal, timeout);
  try {
    const response = await fetch(url, {
      redirect: "manual",
      // Node type declarations may refer to a different version of Undici.
      ...(init as RequestInit),
      method: "POST",
      headers,
      body: body.toString(),
      signal: request.signal
    });
    return parseResponse(response, await response.text());
  } finally {
    request.cleanup?.();
  }
}

function parseResponse(response: Response, text: string) {
  let data;
  if (text.trim()) {
    try {
      data = JSON.parse(text);
    } catch (error) {
      if (response.ok) throw error;
    }
  }
  if (response.ok || data?.error) return data;

  // OAuth errors may be returned only in WWW-Authenticate.
  const challenge = response.headers.get("www-authenticate");
  if (challenge && /^Bearer /i.test(challenge)) {
    const code = challenge.match(/\berror="([^"]+)"/)?.[1];
    if (code)
      return {
        error: code,
        error_description: challenge.match(/\berror_description="([^"]*)"/)?.[1]
      };
  }
  if (!text.trim() && response.status >= 400 && response.status < 500) return;
  throw new Error(`YooMoney HTTP ${response.status}`);
}
