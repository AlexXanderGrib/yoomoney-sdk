[**YooMoney SDK**](README.md)

***

[YooMoney SDK](README.md) / api

# api

## Classes

### API

Defined in: [src/api.ts:60](https://github.com/AlexXanderGrib/yoomoney-sdk/blob/main/src/api.ts#L60)

Имплементирует [основное API YooMoney](https://yoomoney.ru/docs/wallet)

#### See

[https://yoomoney.ru/docs/wallet\|Описание](https://yoomoney.ru/docs/wallet|Описание)
 API

#### Constructors

##### Constructor

> **new API**(`options`): [`API`](#api)

Defined in: [src/api.ts:65](https://github.com/AlexXanderGrib/yoomoney-sdk/blob/main/src/api.ts#L65)

###### Parameters

###### options

[`APIOptions`](#apioptions)

###### Returns

[`API`](#api)

#### Properties

##### baseURL

> `readonly` **baseURL**: `string`

Defined in: [src/api.ts:62](https://github.com/AlexXanderGrib/yoomoney-sdk/blob/main/src/api.ts#L62)

##### fetchOptions

> `readonly` **fetchOptions**: [`FetchOptions`](index.md#fetchoptions)

Defined in: [src/api.ts:63](https://github.com/AlexXanderGrib/yoomoney-sdk/blob/main/src/api.ts#L63)

##### token

> **token**: `string`

Defined in: [src/api.ts:61](https://github.com/AlexXanderGrib/yoomoney-sdk/blob/main/src/api.ts#L61)

#### Methods

##### accountInfo()

> **accountInfo**(`options?`): `Promise`\<[`AccountInfoResponse`](api.types.md#accountinforesponse)\>

Defined in: [src/api.ts:120](https://github.com/AlexXanderGrib/yoomoney-sdk/blob/main/src/api.ts#L120)

Получение информации о состоянии счета пользователя.

Требуемые права токена: `account-info`.

###### Parameters

###### options?

[`FetchOptions`](index.md#fetchoptions)

Настройки этого запроса.

###### Returns

`Promise`\<[`AccountInfoResponse`](api.types.md#accountinforesponse)\>

###### Throws

###### Throws

##### call()

> **call**\<`T`\>(`method`, `parameters`, `options?`): `Promise`\<`T`\>

Defined in: [src/api.ts:87](https://github.com/AlexXanderGrib/yoomoney-sdk/blob/main/src/api.ts#L87)

Позволяет совершить вызов произвольного метода API

###### Type Parameters

###### T

`T` = `any`

###### Parameters

###### method

`string`

Название метода

###### parameters

`QueryStringifiable`

Параметры метода

###### options?

[`FetchOptions`](index.md#fetchoptions)

Настройки этого запроса.

###### Returns

`Promise`\<`T`\>

###### Throws

###### Throws

##### ~~incomingTransferAccept()~~

> **incomingTransferAccept**(`parameters`, `options?`): `Promise`\<[`IncomingTransferAcceptResponse`](api.types.md#incomingtransferacceptresponse)\>

Defined in: [src/api.ts:217](https://github.com/AlexXanderGrib/yoomoney-sdk/blob/main/src/api.ts#L217)

###### Parameters

###### parameters

[`IncomingTransferAcceptParameters`](api.types.md#incomingtransferacceptparameters)

###### options?

[`FetchOptions`](index.md#fetchoptions)

###### Returns

`Promise`\<[`IncomingTransferAcceptResponse`](api.types.md#incomingtransferacceptresponse)\>

###### Deprecated

Приём защищённых переводов отсутствует в текущей документации ЮMoney.

##### ~~incomingTransferReject()~~

> **incomingTransferReject**(`parameters`, `options?`): `Promise`\<[`IncomingTransferRejectResponse`](api.types.md#incomingtransferrejectresponse)\>

Defined in: [src/api.ts:225](https://github.com/AlexXanderGrib/yoomoney-sdk/blob/main/src/api.ts#L225)

###### Parameters

###### parameters

[`IncomingTransferRejectParameters`](api.types.md#incomingtransferrejectparameters)

###### options?

[`FetchOptions`](index.md#fetchoptions)

###### Returns

`Promise`\<[`IncomingTransferRejectResponse`](api.types.md#incomingtransferrejectresponse)\>

###### Deprecated

Отклонение защищённых переводов отсутствует в текущей документации ЮMoney.

##### operationDetails()

> **operationDetails**(`parameters`, `options?`): `Promise`\<[`Operation`](api.types.md#operation)\>

Defined in: [src/api.ts:155](https://github.com/AlexXanderGrib/yoomoney-sdk/blob/main/src/api.ts#L155)

Позволяет получить детальную информацию об операции из истории.

Требуемые права токена: `operation-details`.

###### Parameters

###### parameters

[`OperationDetailsParameters`](api.types.md#operationdetailsparameters)

Параметры вызова

###### options?

[`FetchOptions`](index.md#fetchoptions)

Настройки этого запроса.

###### Returns

`Promise`\<[`Operation`](api.types.md#operation)\>

###### Throws

###### Throws

##### operationHistory()

> **operationHistory**(`parameters?`, `options?`): `Promise`\<[`OperationHistoryResponse`](api.types.md#operationhistoryresponse)\>

Defined in: [src/api.ts:136](https://github.com/AlexXanderGrib/yoomoney-sdk/blob/main/src/api.ts#L136)

Метод позволяет просматривать историю операций (полностью или частично) в постраничном режиме. Записи истории выдаются в обратном хронологическом порядке: от последних к более ранним.

Требуемые права токена: `operation-history`.

###### Parameters

###### parameters?

[`OperationHistoryParameters`](api.types.md#operationhistoryparameters) = `{}`

Параметры вызова

###### options?

[`FetchOptions`](index.md#fetchoptions)

Настройки этого запроса.

###### Returns

`Promise`\<[`OperationHistoryResponse`](api.types.md#operationhistoryresponse)\>

###### Throws

###### Throws

##### processPayment()

> **processPayment**(`parameters`, `options?`): `Promise`\<[`ProcessPaymentResponse`](api.types.md#processpaymentresponse)\>

Defined in: [src/api.ts:209](https://github.com/AlexXanderGrib/yoomoney-sdk/blob/main/src/api.ts#L209)

Подтверждение платежа, ранее созданного методом
[request-payment](https://yoomoney.ru/docs/wallet/process-payments/request-payment).
Указание метода проведения платежа.

###### Parameters

###### parameters

[`ProcessPaymentParameters`](api.types.md#processpaymentparameters)

Параметры вызова

###### options?

[`FetchOptions`](index.md#fetchoptions)

Настройки этого запроса.

###### Returns

`Promise`\<[`ProcessPaymentResponse`](api.types.md#processpaymentresponse)\>

###### Throws

###### Throws

##### requestPayment()

> **requestPayment**(`parameters`, `options?`): `Promise`\<[`RequestPaymentResponse`](api.types.md#requestpaymentresponse)\>

Defined in: [src/api.ts:182](https://github.com/AlexXanderGrib/yoomoney-sdk/blob/main/src/api.ts#L182)

Создание платежа, проверка параметров и возможности приема
платежа магазином или перевода средств на счет пользователя
ЮMoney.

Требуемые права токена:
- для платежа в магазин: `payment.to-pattern`
(«шаблон платежа») или `payment-shop`.

- для перевода средств на счета других пользователей:
 `payment.to-account` («идентификатор получателя»,
«тип идентификатора») или `payment-p2p`.

###### Parameters

###### parameters

[`RequestPaymentParameters`](api.types.md#requestpaymentparameters)

Параметры вызова

###### options?

[`FetchOptions`](index.md#fetchoptions)

Настройки этого запроса.

###### Returns

`Promise`\<[`RequestPaymentResponse`](api.types.md#requestpaymentresponse)\>

###### Throws

###### Throws

***

### YMApiError

Defined in: [src/api.ts:19](https://github.com/AlexXanderGrib/yoomoney-sdk/blob/main/src/api.ts#L19)

Ошибка, которую выбрасывает API при ошибочном ответе от сервера

#### Extends

- [`YMError`](#ymerror)

#### Constructors

##### Constructor

> **new YMApiError**(`response`): [`YMApiError`](#ymapierror)

Defined in: [src/api.ts:26](https://github.com/AlexXanderGrib/yoomoney-sdk/blob/main/src/api.ts#L26)

Объект ответа

###### Parameters

###### response

`AnyRecord`

###### Returns

[`YMApiError`](#ymapierror)

###### Overrides

[`YMError`](#ymerror).[`constructor`](#constructor-3)

#### Properties

##### cause?

> `optional` **cause?**: `unknown`

Defined in: [node\_modules/typescript/lib/lib.es2022.error.d.ts:24](https://github.com/AlexXanderGrib/yoomoney-sdk/blob/main/src/../node_modules/typescript/lib/lib.es2022.error.d.ts#L24)

###### Inherited from

[`YMError`](#ymerror).[`cause`](#cause-2)

##### code

> **code**: `string`

Defined in: [src/api.ts:20](https://github.com/AlexXanderGrib/yoomoney-sdk/blob/main/src/api.ts#L20)

##### message

> **message**: `string`

Defined in: [node\_modules/typescript/lib/lib.es5.d.ts:1075](https://github.com/AlexXanderGrib/yoomoney-sdk/blob/main/src/../node_modules/typescript/lib/lib.es5.d.ts#L1075)

###### Inherited from

[`YMError`](#ymerror).[`message`](#message-2)

##### name

> **name**: `string`

Defined in: [node\_modules/typescript/lib/lib.es5.d.ts:1074](https://github.com/AlexXanderGrib/yoomoney-sdk/blob/main/src/../node_modules/typescript/lib/lib.es5.d.ts#L1074)

###### Inherited from

[`YMError`](#ymerror).[`name`](#name-2)

##### response

> **response**: `AnyRecord`

Defined in: [src/api.ts:26](https://github.com/AlexXanderGrib/yoomoney-sdk/blob/main/src/api.ts#L26)

##### stack?

> `optional` **stack?**: `string`

Defined in: [node\_modules/typescript/lib/lib.es5.d.ts:1076](https://github.com/AlexXanderGrib/yoomoney-sdk/blob/main/src/../node_modules/typescript/lib/lib.es5.d.ts#L1076)

###### Inherited from

[`YMError`](#ymerror).[`stack`](#stack-2)

##### stackTraceLimit

> `static` **stackTraceLimit**: `number`

Defined in: [node\_modules/@types/node/globals.d.ts:68](https://github.com/AlexXanderGrib/yoomoney-sdk/blob/main/src/../node_modules/@types/node/globals.d.ts#L68)

The `Error.stackTraceLimit` property specifies the number of stack frames
collected by a stack trace (whether generated by `new Error().stack` or
`Error.captureStackTrace(obj)`).

The default value is `10` but may be set to any valid JavaScript number. Changes
will affect any stack trace captured _after_ the value has been changed.

If set to a non-number value, or set to a negative number, stack traces will
not capture any frames.

###### Inherited from

[`YMError`](#ymerror).[`stackTraceLimit`](#stacktracelimit-2)

#### Methods

##### captureStackTrace()

> `static` **captureStackTrace**(`targetObject`, `constructorOpt?`): `void`

Defined in: [node\_modules/@types/node/globals.d.ts:52](https://github.com/AlexXanderGrib/yoomoney-sdk/blob/main/src/../node_modules/@types/node/globals.d.ts#L52)

Creates a `.stack` property on `targetObject`, which when accessed returns
a string representing the location in the code at which
`Error.captureStackTrace()` was called.

```js
const myObject = {};
Error.captureStackTrace(myObject);
myObject.stack;  // Similar to `new Error().stack`
```

The first line of the trace will be prefixed with
`${myObject.name}: ${myObject.message}`.

The optional `constructorOpt` argument accepts a function. If given, all frames
above `constructorOpt`, including `constructorOpt`, will be omitted from the
generated stack trace.

The `constructorOpt` argument is useful for hiding implementation
details of error generation from the user. For instance:

```js
function a() {
  b();
}

function b() {
  c();
}

function c() {
  // Create an error without stack trace to avoid calculating the stack trace twice.
  const { stackTraceLimit } = Error;
  Error.stackTraceLimit = 0;
  const error = new Error();
  Error.stackTraceLimit = stackTraceLimit;

  // Capture the stack trace above function b
  Error.captureStackTrace(error, b); // Neither function c, nor b is included in the stack trace
  throw error;
}

a();
```

###### Parameters

###### targetObject

`object`

###### constructorOpt?

`Function`

###### Returns

`void`

###### Inherited from

[`YMError`](#ymerror).[`captureStackTrace`](#capturestacktrace-2)

##### isError()

> `static` **isError**(`error`): `error is Error`

Defined in: [node\_modules/typescript/lib/lib.esnext.error.d.ts:21](https://github.com/AlexXanderGrib/yoomoney-sdk/blob/main/src/../node_modules/typescript/lib/lib.esnext.error.d.ts#L21)

Indicates whether the argument provided is a built-in Error instance or not.

###### Parameters

###### error

`unknown`

###### Returns

`error is Error`

###### Inherited from

[`YMError`](#ymerror).[`isError`](#iserror-2)

##### prepareStackTrace()

> `static` **prepareStackTrace**(`err`, `stackTraces`): `any`

Defined in: [node\_modules/@types/node/globals.d.ts:56](https://github.com/AlexXanderGrib/yoomoney-sdk/blob/main/src/../node_modules/@types/node/globals.d.ts#L56)

###### Parameters

###### err

`Error`

###### stackTraces

`CallSite`[]

###### Returns

`any`

###### See

https://v8.dev/docs/stack-trace-api#customizing-stack-traces

###### Inherited from

[`YMError`](#ymerror).[`prepareStackTrace`](#preparestacktrace-2)

***

### YMApiVoidResponseError

Defined in: [src/api.ts:39](https://github.com/AlexXanderGrib/yoomoney-sdk/blob/main/src/api.ts#L39)

Ошибка, если API возвращает пустую строку ответе
Скорее всего это связано с отсутствием прав токена

#### See

https://github.com/AlexXanderGrib/yoomoney-sdk/issues/4

#### Extends

- [`YMError`](#ymerror)

#### Constructors

##### Constructor

> **new YMApiVoidResponseError**(): [`YMApiVoidResponseError`](#ymapivoidresponseerror)

Defined in: [src/api.ts:40](https://github.com/AlexXanderGrib/yoomoney-sdk/blob/main/src/api.ts#L40)

###### Returns

[`YMApiVoidResponseError`](#ymapivoidresponseerror)

###### Overrides

[`YMError`](#ymerror).[`constructor`](#constructor-3)

#### Properties

##### cause?

> `optional` **cause?**: `unknown`

Defined in: [node\_modules/typescript/lib/lib.es2022.error.d.ts:24](https://github.com/AlexXanderGrib/yoomoney-sdk/blob/main/src/../node_modules/typescript/lib/lib.es2022.error.d.ts#L24)

###### Inherited from

[`YMError`](#ymerror).[`cause`](#cause-2)

##### message

> **message**: `string`

Defined in: [node\_modules/typescript/lib/lib.es5.d.ts:1075](https://github.com/AlexXanderGrib/yoomoney-sdk/blob/main/src/../node_modules/typescript/lib/lib.es5.d.ts#L1075)

###### Inherited from

[`YMError`](#ymerror).[`message`](#message-2)

##### name

> **name**: `string`

Defined in: [node\_modules/typescript/lib/lib.es5.d.ts:1074](https://github.com/AlexXanderGrib/yoomoney-sdk/blob/main/src/../node_modules/typescript/lib/lib.es5.d.ts#L1074)

###### Inherited from

[`YMError`](#ymerror).[`name`](#name-2)

##### stack?

> `optional` **stack?**: `string`

Defined in: [node\_modules/typescript/lib/lib.es5.d.ts:1076](https://github.com/AlexXanderGrib/yoomoney-sdk/blob/main/src/../node_modules/typescript/lib/lib.es5.d.ts#L1076)

###### Inherited from

[`YMError`](#ymerror).[`stack`](#stack-2)

##### stackTraceLimit

> `static` **stackTraceLimit**: `number`

Defined in: [node\_modules/@types/node/globals.d.ts:68](https://github.com/AlexXanderGrib/yoomoney-sdk/blob/main/src/../node_modules/@types/node/globals.d.ts#L68)

The `Error.stackTraceLimit` property specifies the number of stack frames
collected by a stack trace (whether generated by `new Error().stack` or
`Error.captureStackTrace(obj)`).

The default value is `10` but may be set to any valid JavaScript number. Changes
will affect any stack trace captured _after_ the value has been changed.

If set to a non-number value, or set to a negative number, stack traces will
not capture any frames.

###### Inherited from

[`YMError`](#ymerror).[`stackTraceLimit`](#stacktracelimit-2)

#### Methods

##### captureStackTrace()

> `static` **captureStackTrace**(`targetObject`, `constructorOpt?`): `void`

Defined in: [node\_modules/@types/node/globals.d.ts:52](https://github.com/AlexXanderGrib/yoomoney-sdk/blob/main/src/../node_modules/@types/node/globals.d.ts#L52)

Creates a `.stack` property on `targetObject`, which when accessed returns
a string representing the location in the code at which
`Error.captureStackTrace()` was called.

```js
const myObject = {};
Error.captureStackTrace(myObject);
myObject.stack;  // Similar to `new Error().stack`
```

The first line of the trace will be prefixed with
`${myObject.name}: ${myObject.message}`.

The optional `constructorOpt` argument accepts a function. If given, all frames
above `constructorOpt`, including `constructorOpt`, will be omitted from the
generated stack trace.

The `constructorOpt` argument is useful for hiding implementation
details of error generation from the user. For instance:

```js
function a() {
  b();
}

function b() {
  c();
}

function c() {
  // Create an error without stack trace to avoid calculating the stack trace twice.
  const { stackTraceLimit } = Error;
  Error.stackTraceLimit = 0;
  const error = new Error();
  Error.stackTraceLimit = stackTraceLimit;

  // Capture the stack trace above function b
  Error.captureStackTrace(error, b); // Neither function c, nor b is included in the stack trace
  throw error;
}

a();
```

###### Parameters

###### targetObject

`object`

###### constructorOpt?

`Function`

###### Returns

`void`

###### Inherited from

[`YMError`](#ymerror).[`captureStackTrace`](#capturestacktrace-2)

##### isError()

> `static` **isError**(`error`): `error is Error`

Defined in: [node\_modules/typescript/lib/lib.esnext.error.d.ts:21](https://github.com/AlexXanderGrib/yoomoney-sdk/blob/main/src/../node_modules/typescript/lib/lib.esnext.error.d.ts#L21)

Indicates whether the argument provided is a built-in Error instance or not.

###### Parameters

###### error

`unknown`

###### Returns

`error is Error`

###### Inherited from

[`YMError`](#ymerror).[`isError`](#iserror-2)

##### prepareStackTrace()

> `static` **prepareStackTrace**(`err`, `stackTraces`): `any`

Defined in: [node\_modules/@types/node/globals.d.ts:56](https://github.com/AlexXanderGrib/yoomoney-sdk/blob/main/src/../node_modules/@types/node/globals.d.ts#L56)

###### Parameters

###### err

`Error`

###### stackTraces

`CallSite`[]

###### Returns

`any`

###### See

https://v8.dev/docs/stack-trace-api#customizing-stack-traces

###### Inherited from

[`YMError`](#ymerror).[`prepareStackTrace`](#preparestacktrace-2)

***

### YMError

Defined in: [src/api.ts:9](https://github.com/AlexXanderGrib/yoomoney-sdk/blob/main/src/api.ts#L9)

Базовый класс для ошибок API
Напрямую не инстанциируется, но может использоваться для проверки instanceof

#### Extends

- `Error`

#### Extended by

- [`YMApiError`](#ymapierror)
- [`YMApiVoidResponseError`](#ymapivoidresponseerror)

#### Constructors

##### Constructor

> **new YMError**(`message`, `options?`): [`YMError`](#ymerror)

Defined in: [src/api.ts:10](https://github.com/AlexXanderGrib/yoomoney-sdk/blob/main/src/api.ts#L10)

###### Parameters

###### message

`string`

###### options?

`ErrorOptions`

###### Returns

[`YMError`](#ymerror)

###### Overrides

`Error.constructor`

#### Properties

##### cause?

> `optional` **cause?**: `unknown`

Defined in: [node\_modules/typescript/lib/lib.es2022.error.d.ts:24](https://github.com/AlexXanderGrib/yoomoney-sdk/blob/main/src/../node_modules/typescript/lib/lib.es2022.error.d.ts#L24)

###### Inherited from

`Error.cause`

##### message

> **message**: `string`

Defined in: [node\_modules/typescript/lib/lib.es5.d.ts:1075](https://github.com/AlexXanderGrib/yoomoney-sdk/blob/main/src/../node_modules/typescript/lib/lib.es5.d.ts#L1075)

###### Inherited from

`Error.message`

##### name

> **name**: `string`

Defined in: [node\_modules/typescript/lib/lib.es5.d.ts:1074](https://github.com/AlexXanderGrib/yoomoney-sdk/blob/main/src/../node_modules/typescript/lib/lib.es5.d.ts#L1074)

###### Inherited from

`Error.name`

##### stack?

> `optional` **stack?**: `string`

Defined in: [node\_modules/typescript/lib/lib.es5.d.ts:1076](https://github.com/AlexXanderGrib/yoomoney-sdk/blob/main/src/../node_modules/typescript/lib/lib.es5.d.ts#L1076)

###### Inherited from

`Error.stack`

##### stackTraceLimit

> `static` **stackTraceLimit**: `number`

Defined in: [node\_modules/@types/node/globals.d.ts:68](https://github.com/AlexXanderGrib/yoomoney-sdk/blob/main/src/../node_modules/@types/node/globals.d.ts#L68)

The `Error.stackTraceLimit` property specifies the number of stack frames
collected by a stack trace (whether generated by `new Error().stack` or
`Error.captureStackTrace(obj)`).

The default value is `10` but may be set to any valid JavaScript number. Changes
will affect any stack trace captured _after_ the value has been changed.

If set to a non-number value, or set to a negative number, stack traces will
not capture any frames.

###### Inherited from

`Error.stackTraceLimit`

#### Methods

##### captureStackTrace()

> `static` **captureStackTrace**(`targetObject`, `constructorOpt?`): `void`

Defined in: [node\_modules/@types/node/globals.d.ts:52](https://github.com/AlexXanderGrib/yoomoney-sdk/blob/main/src/../node_modules/@types/node/globals.d.ts#L52)

Creates a `.stack` property on `targetObject`, which when accessed returns
a string representing the location in the code at which
`Error.captureStackTrace()` was called.

```js
const myObject = {};
Error.captureStackTrace(myObject);
myObject.stack;  // Similar to `new Error().stack`
```

The first line of the trace will be prefixed with
`${myObject.name}: ${myObject.message}`.

The optional `constructorOpt` argument accepts a function. If given, all frames
above `constructorOpt`, including `constructorOpt`, will be omitted from the
generated stack trace.

The `constructorOpt` argument is useful for hiding implementation
details of error generation from the user. For instance:

```js
function a() {
  b();
}

function b() {
  c();
}

function c() {
  // Create an error without stack trace to avoid calculating the stack trace twice.
  const { stackTraceLimit } = Error;
  Error.stackTraceLimit = 0;
  const error = new Error();
  Error.stackTraceLimit = stackTraceLimit;

  // Capture the stack trace above function b
  Error.captureStackTrace(error, b); // Neither function c, nor b is included in the stack trace
  throw error;
}

a();
```

###### Parameters

###### targetObject

`object`

###### constructorOpt?

`Function`

###### Returns

`void`

###### Inherited from

`Error.captureStackTrace`

##### isError()

> `static` **isError**(`error`): `error is Error`

Defined in: [node\_modules/typescript/lib/lib.esnext.error.d.ts:21](https://github.com/AlexXanderGrib/yoomoney-sdk/blob/main/src/../node_modules/typescript/lib/lib.esnext.error.d.ts#L21)

Indicates whether the argument provided is a built-in Error instance or not.

###### Parameters

###### error

`unknown`

###### Returns

`error is Error`

###### Inherited from

`Error.isError`

##### prepareStackTrace()

> `static` **prepareStackTrace**(`err`, `stackTraces`): `any`

Defined in: [node\_modules/@types/node/globals.d.ts:56](https://github.com/AlexXanderGrib/yoomoney-sdk/blob/main/src/../node_modules/@types/node/globals.d.ts#L56)

###### Parameters

###### err

`Error`

###### stackTraces

`CallSite`[]

###### Returns

`any`

###### See

https://v8.dev/docs/stack-trace-api#customizing-stack-traces

###### Inherited from

`Error.prepareStackTrace`

## Type Aliases

### APIOptions

> **APIOptions** = [`FetchOptions`](index.md#fetchoptions) & `object`

Defined in: [src/api.ts:47](https://github.com/AlexXanderGrib/yoomoney-sdk/blob/main/src/api.ts#L47)

Настройки клиента API и параметры запросов по умолчанию.

#### Type Declaration

##### baseURL?

> `optional` **baseURL?**: `string`

Базовый URL методов кошелька. По умолчанию `https://yoomoney.ru/api`.

##### token

> **token**: `string`

Токен авторизации пользователя.
