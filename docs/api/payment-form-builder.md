[**YooMoney SDK**](README.md)

***

[YooMoney SDK](README.md) / payment-form-builder

# payment-form-builder

## Classes

### PaymentFormBuilder

Defined in: [src/payment-form-builder.ts:121](https://github.com/AlexXanderGrib/yoomoney-sdk/blob/main/src/payment-form-builder.ts#L121)

Генерирует HTML формы для переводов
 PaymentFormBuilder

#### Constructors

##### Constructor

> **new PaymentFormBuilder**(`config?`, `url?`): [`PaymentFormBuilder`](#paymentformbuilder)

Defined in: [src/payment-form-builder.ts:130](https://github.com/AlexXanderGrib/yoomoney-sdk/blob/main/src/payment-form-builder.ts#L130)

Creates an instance of PaymentFormBuilder.

###### Parameters

###### config?

[`FormConfig`](#formconfig) = `...`

Изначальные настройки формы

###### url?

`string` = `FORM_ACTION_URL`

###### Returns

[`PaymentFormBuilder`](#paymentformbuilder)

#### Properties

##### config

> `readonly` **config**: [`FormConfig`](#formconfig)

Defined in: [src/payment-form-builder.ts:131](https://github.com/AlexXanderGrib/yoomoney-sdk/blob/main/src/payment-form-builder.ts#L131)

Изначальные настройки формы

##### ~~setComment~~

> `readonly` **setComment**: (`value`) => `this`

Defined in: [src/payment-form-builder.ts:210](https://github.com/AlexXanderGrib/yoomoney-sdk/blob/main/src/payment-form-builder.ts#L210)

###### Parameters

###### value

`string` \| `undefined`

###### Returns

`this`

###### Deprecated

**Поле игнорируется ЮMoney**

##### ~~setFormComment~~

> `readonly` **setFormComment**: (`value`) => `this`

Defined in: [src/payment-form-builder.ts:206](https://github.com/AlexXanderGrib/yoomoney-sdk/blob/main/src/payment-form-builder.ts#L206)

###### Parameters

###### value

`string` \| `undefined`

###### Returns

`this`

###### Deprecated

**Поле игнорируется ЮMoney**

##### setLabel

> `readonly` **setLabel**: (`value`) => `this`

Defined in: [src/payment-form-builder.ts:201](https://github.com/AlexXanderGrib/yoomoney-sdk/blob/main/src/payment-form-builder.ts#L201)

###### Parameters

###### value

`string` \| `undefined`

###### Returns

`this`

##### setPaymentType

> `readonly` **setPaymentType**: (`value`) => `this`

Defined in: [src/payment-form-builder.ts:200](https://github.com/AlexXanderGrib/yoomoney-sdk/blob/main/src/payment-form-builder.ts#L200)

###### Parameters

###### value

`AutoComplete`\<[`PaymentType`](#paymenttype-1)\> \| `undefined`

###### Returns

`this`

##### setQuickPayForm

> `readonly` **setQuickPayForm**: (`value`) => `this`

Defined in: [src/payment-form-builder.ts:199](https://github.com/AlexXanderGrib/yoomoney-sdk/blob/main/src/payment-form-builder.ts#L199)

###### Parameters

###### value

`AutoComplete`\<`"button"`\> \| `undefined`

###### Returns

`this`

##### ~~setShortDest~~

> `readonly` **setShortDest**: (`value`) => `this`

Defined in: [src/payment-form-builder.ts:208](https://github.com/AlexXanderGrib/yoomoney-sdk/blob/main/src/payment-form-builder.ts#L208)

###### Parameters

###### value

`string` \| `undefined`

###### Returns

`this`

###### Deprecated

**Поле игнорируется ЮMoney**

##### ~~setTargets~~

> `readonly` **setTargets**: (`value`) => `this`

Defined in: [src/payment-form-builder.ts:204](https://github.com/AlexXanderGrib/yoomoney-sdk/blob/main/src/payment-form-builder.ts#L204)

###### Parameters

###### value

`string` \| `undefined`

###### Returns

`this`

###### Deprecated

**Поле игнорируется ЮMoney**

##### url

> `readonly` **url**: `string` = `FORM_ACTION_URL`

Defined in: [src/payment-form-builder.ts:132](https://github.com/AlexXanderGrib/yoomoney-sdk/blob/main/src/payment-form-builder.ts#L132)

#### Methods

##### buildHtml()

> **buildHtml**(`fullPage?`): `string`

Defined in: [src/payment-form-builder.ts:261](https://github.com/AlexXanderGrib/yoomoney-sdk/blob/main/src/payment-form-builder.ts#L261)

Генерирует HTML на основе заданных параметров

###### Parameters

###### fullPage?

`boolean` = `false`

###### Returns

`string`

##### ~~requireAddress()~~

> **requireAddress**(`doRequire?`): `this`

Defined in: [src/payment-form-builder.ts:229](https://github.com/AlexXanderGrib/yoomoney-sdk/blob/main/src/payment-form-builder.ts#L229)

###### Parameters

###### doRequire?

`boolean` = `true`

###### Returns

`this`

###### Deprecated

**Поле игнорируется ЮMoney**

##### ~~requireEmail()~~

> **requireEmail**(`doRequire?`): `this`

Defined in: [src/payment-form-builder.ts:240](https://github.com/AlexXanderGrib/yoomoney-sdk/blob/main/src/payment-form-builder.ts#L240)

###### Parameters

###### doRequire?

`boolean` = `true`

###### Returns

`this`

###### Deprecated

**Поле игнорируется ЮMoney**

##### ~~requireFio()~~

> **requireFio**(`doRequire?`): `this`

Defined in: [src/payment-form-builder.ts:218](https://github.com/AlexXanderGrib/yoomoney-sdk/blob/main/src/payment-form-builder.ts#L218)

###### Parameters

###### doRequire?

`boolean` = `true`

###### Returns

`this`

###### Deprecated

**Поле игнорируется ЮMoney**

##### ~~requirePhone()~~

> **requirePhone**(`doRequire?`): `this`

Defined in: [src/payment-form-builder.ts:251](https://github.com/AlexXanderGrib/yoomoney-sdk/blob/main/src/payment-form-builder.ts#L251)

###### Parameters

###### doRequire?

`boolean` = `true`

###### Returns

`this`

###### Deprecated

**Поле игнорируется ЮMoney**

##### setAmount()

> **setAmount**(`amount`): `this`

Defined in: [src/payment-form-builder.ts:158](https://github.com/AlexXanderGrib/yoomoney-sdk/blob/main/src/payment-form-builder.ts#L158)

Задаёт сумму платежа

###### Parameters

###### amount

`string` \| `number`

Сумма

###### Returns

`this`

###### See

[setSum](#setsum)

##### setReceiver()

> **setReceiver**(`receiver`): `this`

Defined in: [src/payment-form-builder.ts:183](https://github.com/AlexXanderGrib/yoomoney-sdk/blob/main/src/payment-form-builder.ts#L183)

Задаёт получателя платежа

###### Parameters

###### receiver

`string` \| `number`

Получатель

###### Returns

`this`

##### setSuccessURL()

> **setSuccessURL**(`url`): `this`

Defined in: [src/payment-form-builder.ts:194](https://github.com/AlexXanderGrib/yoomoney-sdk/blob/main/src/payment-form-builder.ts#L194)

Задаёт URL перенаправления после успешного платежа

###### Parameters

###### url

`string` \| `URL`

URL

###### Returns

`this`

##### setSum()

> **setSum**(`amount`): `this`

Defined in: [src/payment-form-builder.ts:169](https://github.com/AlexXanderGrib/yoomoney-sdk/blob/main/src/payment-form-builder.ts#L169)

Задаёт сумму платежа

###### Parameters

###### amount

`string` \| `number`

Сумма

###### Returns

`this`

###### See

[setAmount](#setamount)

## Type Aliases

### FormConfig

> **FormConfig** = `object`

Defined in: [src/payment-form-builder.ts:20](https://github.com/AlexXanderGrib/yoomoney-sdk/blob/main/src/payment-form-builder.ts#L20)

#### Properties

##### ~~comment?~~

> `optional` **comment?**: `string`

Defined in: [src/payment-form-builder.ts:77](https://github.com/AlexXanderGrib/yoomoney-sdk/blob/main/src/payment-form-builder.ts#L77)

Поле, в котором можно передать комментарий отправителя перевода. (До 200 символов)

###### Deprecated

**Поле игнорируется ЮMoney**

##### ~~formComment?~~

> `optional` **formComment?**: `string`

Defined in: [src/payment-form-builder.ts:59](https://github.com/AlexXanderGrib/yoomoney-sdk/blob/main/src/payment-form-builder.ts#L59)

Название перевода в истории отправителя (для переводов из кошелька или с привязанной карты). Отображается в кошельке отправителя.

Удобнее всего формировать его из названий магазина и товара. Например: `Мой магазин: валенки белые`

###### Deprecated

**Поле игнорируется ЮMoney**

##### label?

> `optional` **label?**: `string`

Defined in: [src/payment-form-builder.ts:69](https://github.com/AlexXanderGrib/yoomoney-sdk/blob/main/src/payment-form-builder.ts#L69)

Метка, которую сайт или приложение присваивает конкретному переводу. Например, в качестве метки можно указывать код или идентификатор заказа. (До 64 символов)

##### ~~needAddress?~~

> `optional` **needAddress?**: `boolean`

Defined in: [src/payment-form-builder.ts:112](https://github.com/AlexXanderGrib/yoomoney-sdk/blob/main/src/payment-form-builder.ts#L112)

Нужен адрес отправителя.

###### Deprecated

**Поле игнорируется ЮMoney**

##### ~~needEmail?~~

> `optional` **needEmail?**: `boolean`

Defined in: [src/payment-form-builder.ts:96](https://github.com/AlexXanderGrib/yoomoney-sdk/blob/main/src/payment-form-builder.ts#L96)

Нужна электронная почты отправителя.

###### Deprecated

**Поле игнорируется ЮMoney**

##### ~~needFio?~~

> `optional` **needFio?**: `boolean`

Defined in: [src/payment-form-builder.ts:88](https://github.com/AlexXanderGrib/yoomoney-sdk/blob/main/src/payment-form-builder.ts#L88)

Нужны ФИО отправителя.

###### Deprecated

**Поле игнорируется ЮMoney**

##### ~~needPhone?~~

> `optional` **needPhone?**: `boolean`

Defined in: [src/payment-form-builder.ts:104](https://github.com/AlexXanderGrib/yoomoney-sdk/blob/main/src/payment-form-builder.ts#L104)

Нужен телефон отправителя.

###### Deprecated

**Поле игнорируется ЮMoney**

##### paymentType?

> `optional` **paymentType?**: `AutoComplete`\<[`PaymentType`](#paymenttype-1)\>

Defined in: [src/payment-form-builder.ts:45](https://github.com/AlexXanderGrib/yoomoney-sdk/blob/main/src/payment-form-builder.ts#L45)

Способ оплаты. Возможные значения:

`PC` — оплата из кошелька ЮMoney;

`AC` — с банковской карты;

##### quickPayForm?

> `optional` **quickPayForm?**: `AutoComplete`\<[`QuickPayForm`](#quickpayform-1)\>

Defined in: [src/payment-form-builder.ts:28](https://github.com/AlexXanderGrib/yoomoney-sdk/blob/main/src/payment-form-builder.ts#L28)

Для формы ЮMoney используйте `button` (по умолчанию).

##### receiver

> **receiver**: `string`

Defined in: [src/payment-form-builder.ts:24](https://github.com/AlexXanderGrib/yoomoney-sdk/blob/main/src/payment-form-builder.ts#L24)

Номер кошелька ЮMoney, на который нужно зачислять деньги отправителей.

##### ~~shortDest?~~

> `optional` **shortDest?**: `string`

Defined in: [src/payment-form-builder.ts:67](https://github.com/AlexXanderGrib/yoomoney-sdk/blob/main/src/payment-form-builder.ts#L67)

Название перевода на странице подтверждения. Рекомендуем делать его таким же, как `formComment`.

###### Deprecated

**Поле игнорируется ЮMoney**

##### successURL?

> `optional` **successURL?**: `string`

Defined in: [src/payment-form-builder.ts:80](https://github.com/AlexXanderGrib/yoomoney-sdk/blob/main/src/payment-form-builder.ts#L80)

URL-адрес для редиректа после совершения перевода.

##### sum

> **sum**: `number`

Defined in: [src/payment-form-builder.ts:50](https://github.com/AlexXanderGrib/yoomoney-sdk/blob/main/src/payment-form-builder.ts#L50)

Сумма перевода (спишется с отправителя).

##### ~~targets?~~

> `optional` **targets?**: `string`

Defined in: [src/payment-form-builder.ts:35](https://github.com/AlexXanderGrib/yoomoney-sdk/blob/main/src/payment-form-builder.ts#L35)

Назначение платежа. (До 150 символов)

###### Deprecated

**Поле игнорируется ЮMoney**

***

### PaymentType

> **PaymentType** = *typeof* [`PaymentType`](#paymenttype-2)\[keyof *typeof* [`PaymentType`](#paymenttype-2)\]

Defined in: [src/payment-form-builder.ts:4](https://github.com/AlexXanderGrib/yoomoney-sdk/blob/main/src/payment-form-builder.ts#L4)

***

### QuickPayForm

> **QuickPayForm** = *typeof* [`QuickPayForm`](#quickpayform-2)\[keyof *typeof* [`QuickPayForm`](#quickpayform-2)\]

Defined in: [src/payment-form-builder.ts:14](https://github.com/AlexXanderGrib/yoomoney-sdk/blob/main/src/payment-form-builder.ts#L14)

## Variables

### PaymentType

> `const` **PaymentType**: `object`

Defined in: [src/payment-form-builder.ts:4](https://github.com/AlexXanderGrib/yoomoney-sdk/blob/main/src/payment-form-builder.ts#L4)

#### Type Declaration

##### FromCard

> `readonly` **FromCard**: `"AC"` = `"AC"`

##### ~~FromMobileBalance~~

> `readonly` **FromMobileBalance**: `"MC"` = `"MC"`

###### Deprecated

**Вариант игнорируется ЮMoney**. Используйте [PaymentType.FromCard](#fromcard) (`"AC"`)

##### FromWallet

> `readonly` **FromWallet**: `"PC"` = `"PC"`

***

### QuickPayForm

> `const` **QuickPayForm**: `object`

Defined in: [src/payment-form-builder.ts:14](https://github.com/AlexXanderGrib/yoomoney-sdk/blob/main/src/payment-form-builder.ts#L14)

#### Type Declaration

##### Button

> `readonly` **Button**: `"button"` = `"button"`
