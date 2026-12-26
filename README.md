# <img src="./favicon.svg" width="40" height="40" align="absmiddle" alt="" /> YooMoney SDK

> Unofficial TypeScript SDK for the YooMoney Wallet API.

Серверная библиотека для Node.js, Bun и Cloudflare Workers. Поддерживает авторизацию, операции с кошельком, платёжные формы и проверку уведомлений.

[![Test Status](https://github.com/AlexXanderGrib/yoomoney-sdk/actions/workflows/test.yml/badge.svg)](https://github.com/AlexXanderGrib/yoomoney-sdk)
[![Downloads](https://img.shields.io/npm/dt/yoomoney-sdk.svg)](https://npmjs.com/package/yoomoney-sdk)
[![last commit](https://img.shields.io/github/last-commit/AlexXanderGrib/yoomoney-sdk.svg)](https://github.com/AlexXanderGrib/yoomoney-sdk)
[![codecov](https://img.shields.io/codecov/c/github/AlexXanderGrib/yoomoney-sdk/main.svg)](https://codecov.io/gh/AlexXanderGrib/yoomoney-sdk)
[![GitHub](https://img.shields.io/github/stars/AlexXanderGrib/yoomoney-sdk.svg)](https://github.com/AlexXanderGrib/yoomoney-sdk)
[![yoomoney-sdk](https://snyk.io/advisor/npm-package/yoomoney-sdk/badge.svg)](https://snyk.io/advisor/npm-package/yoomoney-sdk)
[![Known Vulnerabilities](https://snyk.io/test/npm/yoomoney-sdk/badge.svg)](https://snyk.io/test/npm/yoomoney-sdk)
[![Quality](https://img.shields.io/npms-io/quality-score/yoomoney-sdk.svg?label=quality%20%28npms.io%29&)](https://npms.io/search?q=yoomoney-sdk)
[![npm](https://img.shields.io/npm/v/yoomoney-sdk.svg)](https://npmjs.com/package/yoomoney-sdk)
[![license MIT](https://img.shields.io/npm/l/yoomoney-sdk.svg)](https://github.com/AlexXanderGrib/yoomoney-sdk/blob/main/LICENSE.txt)
[![Size](https://img.shields.io/bundlephobia/minzip/yoomoney-sdk)](https://bundlephobia.com/package/yoomoney-sdk)
[![Codacy Badge](https://app.codacy.com/project/badge/Grade/d8a97f34bcf24d809f31c2603df416a6)](https://www.codacy.com/gh/AlexXanderGrib/yoomoney-sdk/dashboard?utm_source=github.com&utm_medium=referral&utm_content=AlexXanderGrib/yoomoney-sdk&utm_campaign=Badge_Grade)

## Установка

SDK v3 не устанавливает дополнительных пакетов. Он использует встроенные `fetch` и Web Crypto. В Cloudflare Workers не нужен флаг `nodejs_compat`.
Для Node.js поддерживаются версии 20.x начиная с 20.19.0 и версии от 22.12.0. Для новых проектов используйте актуальную LTS-версию.

```sh
npm install yoomoney-sdk
```

## Переход с v2 на v3

[Руководство по миграции](https://github.com/AlexXanderGrib/yoomoney-sdk/blob/main/docs/migration-v3.md) · [Инструкция для ИИ-агентов на английском](https://github.com/AlexXanderGrib/yoomoney-sdk/blob/main/MIGRATE-v3.md)

Для миграции с агентом запустите **одну** из команд в каталоге приложения, которое использует SDK. Агент обновит зависимость через менеджер пакетов проекта и прочитает `MIGRATE-v3.md` из установленного пакета v3. Устанавливать скилл не нужно.

**Codex**

```sh
codex "Upgrade yoomoney-sdk to v3 with the project's package manager. Follow MIGRATE-v3.md in the installed yoomoney-sdk package to migrate this app. Run local checks with mocks only and report the changes."
```

**Claude Code**

```sh
claude "Upgrade yoomoney-sdk to v3 with the project's package manager. Follow MIGRATE-v3.md in the installed yoomoney-sdk package to migrate this app. Run local checks with mocks only and report the changes."
```

**OpenCode**

```sh
opencode --prompt "Upgrade yoomoney-sdk to v3 with the project's package manager. Follow MIGRATE-v3.md in the installed yoomoney-sdk package to migrate this app. Run local checks with mocks only and report the changes."
```

После миграции проверьте изменения в коде и lock-файле. Для этих проверок доступ к кошельку не нужен.

## Информация о кошельке

Для вызова `accountInfo()` нужен токен с правом `account-info`. Передайте его через переменную окружения `YOOMONEY_TOKEN`.

```js
import { API } from "yoomoney-sdk";

const api = new API({ token: process.env.YOOMONEY_TOKEN });
api.accountInfo().then(({ balance }) => console.log(balance));
```

[Справочник SDK](https://github.com/AlexXanderGrib/yoomoney-sdk/tree/main/docs/api) · [Примеры](https://github.com/AlexXanderGrib/yoomoney-sdk/tree/main/examples) · [Документация ЮMoney](https://yoomoney.ru/docs/wallet)

В Cloudflare Workers храните токен в секрете Worker. Внутри обработчика используйте `new API({ token: env.YOOMONEY_TOKEN })`.

## Параметры запросов

В v3 оба конструктора принимают один объект. Для `API` обязателен `token` (`APIOptions`), для `Auth` — `clientId` и `redirectUrl` (`AuthOptions`). Если приложению нужен секрет, передайте `clientSecret` в том же объекте. Базовый адрес задаётся через `baseURL`. По умолчанию используются `https://yoomoney.ru/api` и `https://yoomoney.ru/oauth` соответственно. Завершающий слеш необязателен.

```ts
import { API, Auth } from "yoomoney-sdk";

const api = new API({ token, timeout: 5000 });
const auth = new Auth({ clientId, redirectUrl, clientSecret, timeout: 5000 });

await api.accountInfo(); // 5 секунд
await api.accountInfo({ timeout: 1000 }); // 1 секунда только для этого вызова

const controller = new AbortController();
const history = api.operationHistory(
  { records: 10 },
  { timeout: 10000, signal: controller.signal }
);
// Пока запрос выполняется, его можно отменить через controller.abort().
await history;
```

Каждый вызов получает новый таймер. Без `timeout` SDK не задаёт свой лимит. Если переданы и `timeout` в миллисекундах, и `signal`, запрос отменяет тот, кто сработает первым. SDK использует `AbortSignal.any`, а при его отсутствии объединяет сигналы через `AbortController`. Переданный в конструктор `signal` общий для всех запросов, пока вы не переопределите его в конкретном вызове.

Все сетевые методы, включая `api.call(method, parameters, options)` и `auth.exchangeCode2Token(code, options)`, принимают `FetchOptions` последним аргументом. Параметры вызова имеют приоритет над настройками клиента. Заголовки объединяются по имени без учёта регистра. SDK задаёт метод POST, тело формы, `Content-Type`, `Accept`, `User-Agent` и авторизацию API. По умолчанию SDK не следует перенаправлениям.

Параметр `agent` из v2 удалён. SDK не настраивает прокси. Если рантайм поддерживает `dispatcher`, например Node.js с Undici, передайте готовый объект через `new API({ token, dispatcher })`. SDK передаст его в `fetch` без изменений.

## Что поддерживается

| Класс | Назначение |
| --- | --- |
| `Auth` | [Авторизация](https://yoomoney.ru/docs/wallet/using-api/authorization/request-access-token) и обмен кода на токен. Для браузера ЮMoney рекомендует POST через `getAuthForm()`. |
| `API` | Информация о кошельке, история и детали операций, подготовка и подтверждение платежей. |
| `PaymentFormBuilder` | [Форма перевода](https://yoomoney.ru/docs/payment-buttons/using-api/forms) из кошелька (`PC`) или с карты (`AC`). |
| `NotificationChecker` | [Проверка подписи HTTP-уведомлений](https://yoomoney.ru/docs/payment-buttons/using-api/notifications). |

В [P2P-переводе](https://github.com/AlexXanderGrib/yoomoney-sdk/blob/main/examples/2-sending-payment.ts) укажите ровно одну сумму. `amount` задаёт сумму списания, `amount_due` — сумму к получению. Деньги списываются при вызове `processPayment()`. Если статус равен `in_progress`, повторите запрос с теми же параметрами через `next_retry` миллисекунд.

Если API возвращает ошибку, `YMApiError.code` содержит её код, а `YMApiError.response` — данные ответа. При постраничной загрузке истории проверяйте `next_record`. На последней странице это поле отсутствует.

## Уведомления о переводах

В v3 метод `check()` асинхронный. Передайте в `check()` все поля из тела POST-запроса как строки, включая пустые значения. Сохраните исходную запись суммы, например `"98.00"`. Секрет берётся из настроек HTTP-уведомлений кошелька.

```js
import { NotificationChecker } from "yoomoney-sdk";
const checker = new NotificationChecker(process.env.YOOMONEY_SECRET);

// В обработчике POST после разбора application/x-www-form-urlencoded
const notification = await checker.check(req.body);
```

В обработчике с Web API можно передать тело как `await checker.check(new URLSearchParams(await request.text()))`. Повторяющиеся поля будут отклонены.

Подпись `sign` обязательна. ЮMoney указала 18 мая 2026 года как дату отключения `sha1_hash`. Если старое поле ещё приходит, оно входит в подписываемые данные. При неверной подписи SDK выбрасывает `YMNotificationError`.

У тестового уведомления из настроек кошелька может отсутствовать `withdraw_amount`. При `test_notification: true` не зачисляйте деньги. Для реального платежа проверяйте метку и сумму. Сохраняйте `operation_id` вместе с результатом обработки, чтобы повторная доставка не привела к повторному зачислению. После обработки верните HTTP 200. [Пример на Express](https://github.com/AlexXanderGrib/yoomoney-sdk/blob/main/examples/3-gachi-shop.js).

## Совместимость

В v3 поставляется одна ESM-сборка. Код с токеном и секретом должен выполняться только на сервере. В CommonJS по-прежнему работает `const { API } = require("yoomoney-sdk")`. Оба способа загрузки используют одни и те же классы. Для TypeScript в CommonJS используйте TypeScript 5.8+ с `module: "NodeNext"`. Отдельный UMD-файл и глобальный объект больше не поставляются.

В текущей [документации кошелька](https://yoomoney.ru/docs/wallet) отсутствуют методы `incoming-transfer-accept`, `incoming-transfer-reject` и право `incoming-transfers`. В SDK они сохранены для старых интеграций. Их доступность на сервере не подтверждена. Отзыв токена и работа с витринами не имеют отдельных методов SDK.

## Разработка

В клонированном репозитории выполните две команды.

```sh
npm install
npm test
```

Тесты используют локальный сервер. Для них не нужны токен, кошелёк или файл `.env`.

Для [получения личного токена](https://github.com/AlexXanderGrib/yoomoney-sdk/blob/main/examples/4-get-token.js) выполните `npm run build`, затем `node examples/4-get-token.js`. Скрипт запускает временный публичный туннель для обратного вызова OAuth.

[Сборка и документация](https://github.com/AlexXanderGrib/yoomoney-sdk/blob/main/CONTRIBUTING.md) · [Безопасность](https://github.com/AlexXanderGrib/yoomoney-sdk/blob/main/SECURITY.md) · [Лицензия MIT](./LICENSE.txt)
