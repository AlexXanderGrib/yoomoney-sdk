import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import {
  existsSync,
  mkdtempSync,
  readFileSync,
  rmSync,
  writeFileSync
} from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { createRequire } from "node:module";

const [tarball, ...extra] = process.argv.slice(2);
if (!tarball || extra.length) {
  throw new Error("Usage: npm run test:package -- path/to/yoomoney-sdk.tgz");
}

const consumer = `
import {
  API, YMApi, Auth, YMAuth, AuthScope, NotificationChecker, YMNotificationChecker,
  PaymentFormBuilder, YMPaymentFormBuilder, PaymentType, YMFormPaymentType,
  FormPaymentType, QuickPayForm, YMApiError, YMApiVoidResponseError,
  YMAuthError, YMNotificationError, type AccountInfoResponse, type FormConfig,
  type YMFormConfig, type NotificationDTO, type YMNotificationDTO, type FetchOptions, type APIOptions, type AuthOptions
} from "yoomoney-sdk";

const options: FetchOptions = { dispatcher: { dispatch() { return true; } } };
const apiOptions: APIOptions = { ...options, token: "test-token", timeout: 5000, baseURL: "https://example.com/api/" };
const api = new API(apiOptions);
// @ts-expect-error The SDK controls the HTTP method.
const invalidOptions: FetchOptions = { method: "GET" };
// @ts-expect-error API requires a token.
const missingToken: APIOptions = { timeout: 1000 };
// @ts-expect-error OAuth requires a redirect URL.
const missingRedirect: AuthOptions = { clientId: "client" };
// @ts-expect-error OAuth requires a client ID.
const missingClientId: AuthOptions = { redirectUrl: "https://example.com" };
const accountInfo: () => Promise<AccountInfoResponse> = api.accountInfo;
// @ts-expect-error Operation IDs are strings.
const invalidDetails: Parameters<API["operationDetails"]>[0] = { operation_id: 0 };
const payment: Parameters<API["requestPayment"]>[0] = {pattern_id:"p2p", to:"4100", amount_due:1};
// @ts-expect-error Only one amount may be sent.
const invalidPayment: Parameters<API["requestPayment"]>[0] = {pattern_id:"p2p", to:"4100", amount_due:1, amount:1};
const authOptions: AuthOptions = {
  ...options, clientId: "client", redirectUrl: "https://example.com", clientSecret: "secret"
};
const auth = new YMAuth(authOptions);
const perRequest: Parameters<API["operationHistory"]>[1] = { timeout: 100, signal: new AbortController().signal };
const oauthRequest: Parameters<Auth["exchangeCode2Token"]>[1] = perRequest;
const scope: AuthScope = AuthScope.AccountInfo;
const config: FormConfig & YMFormConfig = {
  receiver: "test", sum: 1, paymentType: PaymentType.FromCard, quickPayForm: QuickPayForm.Button
};
const form = new PaymentFormBuilder(config);
const checker = new NotificationChecker("test-secret");
checker.middleware({}, (req, res) => {
  const data: NotificationDTO & YMNotificationDTO = req.body;
  res.json(data);
});

if (
  API !== YMApi || Auth !== YMAuth || NotificationChecker !== YMNotificationChecker ||
  PaymentFormBuilder !== YMPaymentFormBuilder || PaymentType !== YMFormPaymentType ||
  PaymentType !== FormPaymentType || typeof accountInfo !== "function" ||
  !auth.getAuthUrl([scope]).includes("scope=account-info") ||
  !form.buildHtml().includes('value="AC"') ||
  ![YMApiError, YMApiVoidResponseError, YMAuthError, YMNotificationError].every(
    ErrorType => ErrorType.prototype instanceof Error
  )
) throw new Error("Unexpected SDK exports or behavior");
`;

const directory = mkdtempSync(join(tmpdir(), "yoomoney-sdk-consumer-"));
const run = (...args) =>
  execFileSync(process.execPath, args, { cwd: directory, stdio: "inherit" });

try {
  writeFileSync(join(directory, "package.json"), '{"private":true}');
  run(
    process.env.npm_execpath,
    "install",
    "--ignore-scripts",
    "--no-audit",
    "--no-fund",
    resolve(tarball)
  );

  const require = createRequire(join(directory, "consumer.cjs"));
  const pkg = require("yoomoney-sdk/package.json");
  const root = join(directory, "node_modules/yoomoney-sdk");
  assert.deepEqual(pkg.dependencies ?? {}, {});
  assert.equal(pkg.type, "module");
  assert.equal(pkg.main, "./dist/index.js");
  assert.equal(pkg.types, "./dist/index.d.ts");
  assert.equal(pkg.exports["."].default, pkg.main);
  assert.equal(pkg.exports["."].types, pkg.types);
  assert.equal(require.resolve("yoomoney-sdk"), join(root, pkg.main));
  for (const path of [
    ".env",
    "coverage",
    "docs",
    "archive",
    "src",
    "examples",
    "dist/api.js",
    "dist/index.umd.js",
    "dist/index.mjs",
    "dist/__tests__"
  ]) {
    assert.ok(!existsSync(join(root, path)), `Unexpected file in tarball: ${path}`);
  }
  assert.match(readFileSync(join(root, "favicon.svg"), "utf8"), /<svg /);
  assert.equal(
    readFileSync(join(root, "MIGRATE-v3.md"), "utf8"),
    readFileSync("MIGRATE-v3.md", "utf8")
  );

  // Both entry styles must use the same module, including for instanceof checks.
  run(
    "--input-type=module",
    "-e",
    `
    import assert from "node:assert/strict";
    import { createRequire } from "node:module";
    import * as esm from "yoomoney-sdk";
    const cjs = createRequire(import.meta.url)("yoomoney-sdk");
    assert.equal(esm.API.name, "API");
    assert.equal(esm.Auth.name, "Auth");
    assert.equal(cjs.API, esm.API);
    assert.ok(new cjs.YMApiError({ error: "test" }) instanceof esm.YMApiError);
  `
  );

  const files = ["consumer.cts", "consumer.mts"];
  for (const file of files) writeFileSync(join(directory, file), consumer);
  const tsc = resolve("node_modules/typescript/bin/tsc");
  run(tsc, "--strict", "--target", "ES2022", "--module", "NodeNext", ...files);
  run(
    tsc,
    "--strict",
    "--target",
    "ES2022",
    "--module",
    "ESNext",
    "--moduleResolution",
    "bundler",
    "--noEmit",
    "consumer.mts"
  );
  run("consumer.cjs");
  run("consumer.mjs");
} finally {
  rmSync(directory, { recursive: true, force: true });
}
