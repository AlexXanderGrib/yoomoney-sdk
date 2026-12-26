# Migrate an application from yoomoney-sdk v2 to v3

Apply this guide in the **consumer application**. Update only integrations that the project uses. Preserve unrelated edits, the application's public API, payment rules, OAuth scopes and deployment settings.

## 1. Locate the integration

- Identify the owning workspace, package manager, lockfile, runtime and test commands. Check the existing diff. Search imports of `yoomoney-sdk`, including aliases, re-exports, wrappers, mocks and fixtures. Trace the imported symbols before editing similarly named classes.
- Use the project's package manager to install major version 3 in the owning workspace if needed. Keep the dependency in its current section. Verify the resolved version and review the lockfile for unrelated upgrades. If v3 is unavailable, report the blocker. Never patch `node_modules`.
- Check deployment compatibility with Node.js `^20.19.0 || >=22.12.0`, Bun or Cloudflare Workers. The SDK uses built-in fetch and Web Crypto. Workers need no `nodejs_compat` flag for this SDK. Keep credentials and SDK calls on the server.
- Keep root imports and supported CommonJS `require("yoomoney-sdk")` calls. The package ships one ESM build. Replace deep imports, UMD scripts and browser globals. For CommonJS type checking, use TypeScript 5.8+ with NodeNext. Flag incompatible runtime or compiler requirements before changing project-wide settings.

## 2. Migrate clients and requests

| v2 | v3 |
| --- | --- |
| `new API(token)` | `new API({ token })` |
| `new API(token, endpoint)` | `new API({ token, baseURL: endpoint })` |
| `new Auth(clientId, redirectUrl)` | `new Auth({ clientId, redirectUrl })` |
| `new Auth(clientId, redirectUrl, clientSecret, endpoint)` | `new Auth({ clientId, redirectUrl, clientSecret, baseURL: endpoint })` |
| `client.endpoint` | `client.baseURL` (read-only) |
| `checker.check(fields)` | `await checker.check(fields)` |

The same changes apply to `YMApi`, `YMAuth` and `YMNotificationChecker`. Keep the notification constructor `new NotificationChecker(secret)`. Omit unused optional keys. Preserve each client's own base URL and the exact OAuth redirect URL. Create a new client if the endpoint changes. Keep OAuth codes, tokens and secrets out of logs and callback responses.

- `APIOptions` and `AuthOptions` include flat `FetchOptions`. Per-call options go last, separate from API parameters. For example, use `api.accountInfo({ timeout: 1500 })` or `api.operationHistory({ records: 10 }, { timeout: 5000, signal })`. A numeric timeout starts fresh for each request. The first cancellation wins. Per-call headers override matching defaults.
- Find old `agent` arguments and Axios-specific error handling or mocks. Native fetch uses manual redirects by default. A Node HTTP agent cannot be passed as an Undici `dispatcher`. Preserve required proxy routing and TLS settings with a compatible dispatcher where supported. Flag unresolved routing and avoid silently sending requests directly. Keep dependencies used elsewhere in the app.
- Handle `YMApiError.code`, `YMApiError.response`, `YMApiVoidResponseError`, `YMAuthError` and transport failures where relevant. Guard optional fields such as `balance_details`, `label`, `digital_goods`, `next_record` and `payment_id`. Missing `next_record` ends pagination.

## 3. Preserve payment behavior

- P2P requests require exactly one of `amount` (sender pays) or `amount_due` (recipient gets). Preserve the intended amount and the authorization step before `processPayment`. For `in_progress`, keep the same request ID and parameters and respect `next_retry` in milliseconds. A timeout leaves the payment outcome unknown. Reconcile before retrying.
- Review every `incomingTransferReject` call. Version 2.2.0 incorrectly called the acceptance route. Version 3 uses the rejection route. Both transfer methods are deprecated.
- Check payment form allowlists and HTML tests against `https://yoomoney.ru/quickpay/confirm`. The builder escapes attributes, omits unset fields and applies setter changes.

## 4. Verify notifications before processing them

Propagate async handling through callers, error handlers and tests. Catch `YMNotificationError` around the awaited call. Pass every original field as a string, including empty values and decimal formatting. For a Web Request, read the body once with `await checker.check(new URLSearchParams(await request.text()))`. Preserve duplicate fields so verification can reject them.

The SDK verifies HMAC-SHA256 in `sign`. A legacy `sha1_hash` alone is insufficient. Keep it in the input if supplied. Never credit a test notification. Test deliveries can omit `withdraw_amount`. For real payments, match the credited `amount`, currency and label to the order. Persist a unique `operation_id` with the order update in one transaction before acknowledging success. The deprecated Express middleware only remembers completed signatures in one instance.

## 5. Verify and report

Use local mocks and synthetic credentials. Do not read production secrets, contact a live wallet, start a public tunnel, submit payments or change account settings. Inspect test scripts for live calls before running them.

Run the project's type check, build and relevant offline tests. Cover changed paths, including the last history page, OAuth errors, cancellation, payment retries, valid and tampered signatures, concurrent duplicates and retries after failed writes. Search again for missed positional constructors and unawaited checks. Review the diff for secrets and unrelated changes. Report the resolved SDK version, edits, checks run, skipped checks and any manual work left. Leave the changes uncommitted.
