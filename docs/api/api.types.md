[**YooMoney SDK**](README.md)

***

[YooMoney SDK](README.md) / api.types

# api.types

## Type Aliases

### AccountInfoResponse

> **AccountInfoResponse** = `object`

Defined in: [src/api.types.ts:46](https://github.com/AlexXanderGrib/yoomoney-sdk/blob/main/src/api.types.ts#L46)

#### Indexable

> \[`key`: `string`\]: `any`

#### Properties

##### account

> **account**: `string`

Defined in: [src/api.types.ts:50](https://github.com/AlexXanderGrib/yoomoney-sdk/blob/main/src/api.types.ts#L50)

Номер счета пользователя.

##### account\_status

> **account\_status**: `"anonymous"` \| `"named"` \| `"identified"`

Defined in: [src/api.types.ts:65](https://github.com/AlexXanderGrib/yoomoney-sdk/blob/main/src/api.types.ts#L65)

Статус пользователя. Возможные значения:
- `anonymous` — анонимный счет;
- `named` — именной счет;
- `identified` — идентифицированный счет.

##### account\_type

> **account\_type**: `"personal"` \| `"professional"`

Defined in: [src/api.types.ts:72](https://github.com/AlexXanderGrib/yoomoney-sdk/blob/main/src/api.types.ts#L72)

Тип счета пользователя. Возможные значения:
- `personal` — счет пользователя в ЮMoney;
- `professional` — профессиональный счет в ЮMoney.

##### balance

> **balance**: `number`

Defined in: [src/api.types.ts:54](https://github.com/AlexXanderGrib/yoomoney-sdk/blob/main/src/api.types.ts#L54)

Баланс счета пользователя.

##### balance\_details?

> `optional` **balance\_details?**: `AccountBalanceDetails`

Defined in: [src/api.types.ts:79](https://github.com/AlexXanderGrib/yoomoney-sdk/blob/main/src/api.types.ts#L79)

[Расширенная информация о балансе](https://yoomoney.ru/page?id=525218). По умолчанию этот блок отсутствует. Блок появляется, если сейчас или когда-либо ранее были зачисления в очереди, задолженности, блокировки средств.

см. [Параметры объекта balance_details](https://yoomoney.ru/docs/wallet/user-account/account-info#response-nested-balance-details)

##### cards\_linked?

> `optional` **cards\_linked?**: `AccountLinkedCard`[]

Defined in: [src/api.types.ts:88](https://github.com/AlexXanderGrib/yoomoney-sdk/blob/main/src/api.types.ts#L88)

Информация о привязанных банковских картах.

Если к счету не привязано ни одной карты, параметр отсутствует. Если к счету привязана хотя бы одна карта, параметр содержит список данных о привязанных картах.

см. [Параметры объекта cards_linked](https://yoomoney.ru/docs/wallet/user-account/account-info#response-nested-cards-linked)

##### currency

> **currency**: `"643"`

Defined in: [src/api.types.ts:58](https://github.com/AlexXanderGrib/yoomoney-sdk/blob/main/src/api.types.ts#L58)

Код валюты счета пользователя. Всегда `643` (рубль РФ по стандарту ISO 4217).

***

### IncomingTransferAcceptParameters

> **IncomingTransferAcceptParameters** = `object`

Defined in: [src/api.types.ts:549](https://github.com/AlexXanderGrib/yoomoney-sdk/blob/main/src/api.types.ts#L549)

#### Indexable

> \[`key`: `string`\]: `any`

#### Properties

##### operation\_id

> **operation\_id**: `string`

Defined in: [src/api.types.ts:553](https://github.com/AlexXanderGrib/yoomoney-sdk/blob/main/src/api.types.ts#L553)

Идентификатор операции, значение параметра `operation_id` ответа метода [operation-history](https://yoomoney.ru/docs/wallet/user-account/operation-history).

##### protection\_code?

> `optional` **protection\_code?**: `string`

Defined in: [src/api.types.ts:557](https://github.com/AlexXanderGrib/yoomoney-sdk/blob/main/src/api.types.ts#L557)

Код протекции. Строка из 4-х десятичных цифр. Указывается для входящего перевода, защищенного кодом протекции. Для переводов до востребования отсутствует.

***

### IncomingTransferAcceptResponse

> **IncomingTransferAcceptResponse** = `BaseApiErrors` & `object`

Defined in: [src/api.types.ts:561](https://github.com/AlexXanderGrib/yoomoney-sdk/blob/main/src/api.types.ts#L561)

#### Type Declaration

##### ext\_action\_uri?

> `optional` **ext\_action\_uri?**: `string`

Адрес, на который необходимо отправить пользователя для совершения необходимых действий в случае ошибки ext_action_required.

##### protection\_code\_attempts\_available?

> `optional` **protection\_code\_attempts\_available?**: `number`

Количество оставшихся попыток принять входящий перевод защищенный кодом протекции. Присутствует только при неверно введенном коде протекции.

***

### IncomingTransferRejectParameters

> **IncomingTransferRejectParameters** = `object`

Defined in: [src/api.types.ts:574](https://github.com/AlexXanderGrib/yoomoney-sdk/blob/main/src/api.types.ts#L574)

#### Indexable

> \[`key`: `string`\]: `any`

#### Properties

##### operation\_id

> **operation\_id**: `string`

Defined in: [src/api.types.ts:578](https://github.com/AlexXanderGrib/yoomoney-sdk/blob/main/src/api.types.ts#L578)

Идентификатор операции, значение параметра `operation_id` ответа метода [operation-history](https://yoomoney.ru/docs/wallet/user-account/operation-history).

***

### IncomingTransferRejectResponse

> **IncomingTransferRejectResponse** = `BaseApiErrors` & `Record`\<`string`, `any`\>

Defined in: [src/api.types.ts:582](https://github.com/AlexXanderGrib/yoomoney-sdk/blob/main/src/api.types.ts#L582)

***

### Operation

> **Operation** = `object`

Defined in: [src/api.types.ts:157](https://github.com/AlexXanderGrib/yoomoney-sdk/blob/main/src/api.types.ts#L157)

#### Indexable

> \[`key`: `string`\]: `any`

#### Properties

##### amount

> **amount**: `number`

Defined in: [src/api.types.ts:229](https://github.com/AlexXanderGrib/yoomoney-sdk/blob/main/src/api.types.ts#L229)

Сумма операции.

##### amount\_due?

> `optional` **amount\_due?**: `number`

Defined in: [src/api.types.ts:237](https://github.com/AlexXanderGrib/yoomoney-sdk/blob/main/src/api.types.ts#L237)

Сумма к получению. Присутствует для исходящих переводов другим пользователям.

##### ~~answer\_datetime?~~

> `optional` **answer\_datetime?**: `string`

Defined in: [src/api.types.ts:221](https://github.com/AlexXanderGrib/yoomoney-sdk/blob/main/src/api.types.ts#L221)

###### Deprecated

Только для старых переводов с кодом протекции.

##### ~~codepro?~~

> `optional` **codepro?**: `boolean`

Defined in: [src/api.types.ts:209](https://github.com/AlexXanderGrib/yoomoney-sdk/blob/main/src/api.types.ts#L209)

###### Deprecated

Только для старых переводов с кодом протекции.

##### comment?

> `optional` **comment?**: `string`

Defined in: [src/api.types.ts:205](https://github.com/AlexXanderGrib/yoomoney-sdk/blob/main/src/api.types.ts#L205)

Комментарий к переводу или пополнению. Присутствует в истории отправителя перевода или получателя пополнения.

##### datetime

> **datetime**: `string`

Defined in: [src/api.types.ts:241](https://github.com/AlexXanderGrib/yoomoney-sdk/blob/main/src/api.types.ts#L241)

Дата и время совершения операции.

##### details?

> `optional` **details?**: `string`

Defined in: [src/api.types.ts:253](https://github.com/AlexXanderGrib/yoomoney-sdk/blob/main/src/api.types.ts#L253)

Детальное описание платежа. Строка произвольного формата, может содержать любые символы и переводы строк. Необязательный параметр.

##### digital\_goods?

> `optional` **digital\_goods?**: `DigitalGoodsDescription`

Defined in: [src/api.types.ts:245](https://github.com/AlexXanderGrib/yoomoney-sdk/blob/main/src/api.types.ts#L245)

Данные о цифровом товаре (пин-коды и бонусы игр, iTunes, Xbox, etc.) Поле присутствует при успешном платеже в магазины цифровых товаров. Описание формата

##### direction

> **direction**: `"in"` \| `"out"`

Defined in: [src/api.types.ts:178](https://github.com/AlexXanderGrib/yoomoney-sdk/blob/main/src/api.types.ts#L178)

Направление движения средств. Может принимать значения:
- `in` (приход);
- `out` (расход).

##### ~~expires?~~

> `optional` **expires?**: `string`

Defined in: [src/api.types.ts:217](https://github.com/AlexXanderGrib/yoomoney-sdk/blob/main/src/api.types.ts#L217)

###### Deprecated

Только для старых переводов с кодом протекции.

##### fee?

> `optional` **fee?**: `number`

Defined in: [src/api.types.ts:233](https://github.com/AlexXanderGrib/yoomoney-sdk/blob/main/src/api.types.ts#L233)

Сумма комиссии. Присутствует для исходящих переводов другим пользователям.

##### label?

> `optional` **label?**: `string`

Defined in: [src/api.types.ts:183](https://github.com/AlexXanderGrib/yoomoney-sdk/blob/main/src/api.types.ts#L183)

Метка платежа. Присутствует для входящих и исходящих переводов другим пользователям ЮMoney, у которых был указан параметр `label` вызова [request-payment](https://yoomoney.ru/docs/wallet/process-payments/request-payment#request-transfer-label).

##### message?

> `optional` **message?**: `string`

Defined in: [src/api.types.ts:201](https://github.com/AlexXanderGrib/yoomoney-sdk/blob/main/src/api.types.ts#L201)

Сообщение получателю перевода. Присутствует для переводов другим пользователям.

##### operation\_id

> **operation\_id**: `string`

Defined in: [src/api.types.ts:161](https://github.com/AlexXanderGrib/yoomoney-sdk/blob/main/src/api.types.ts#L161)

Идентификатор операции.

##### pattern\_id?

> `optional` **pattern\_id?**: `string`

Defined in: [src/api.types.ts:172](https://github.com/AlexXanderGrib/yoomoney-sdk/blob/main/src/api.types.ts#L172)

Идентификатор шаблона, по которому совершен платеж. Присутствует только для платежей.

##### ~~protection\_code?~~

> `optional` **protection\_code?**: `string`

Defined in: [src/api.types.ts:213](https://github.com/AlexXanderGrib/yoomoney-sdk/blob/main/src/api.types.ts#L213)

###### Deprecated

Только для старых переводов с кодом протекции.

##### recipient?

> `optional` **recipient?**: `string`

Defined in: [src/api.types.ts:188](https://github.com/AlexXanderGrib/yoomoney-sdk/blob/main/src/api.types.ts#L188)

Идентификатор получателя перевода. Присутствует для исходящих переводов другим пользователям.

##### recipient\_type?

> `optional` **recipient\_type?**: `"account"` \| `"phone"` \| `"email"`

Defined in: [src/api.types.ts:197](https://github.com/AlexXanderGrib/yoomoney-sdk/blob/main/src/api.types.ts#L197)

Тип идентификатора получателя перевода. Возможные значения:
- `account` — номер счета получателя в сервисе ЮMoney;
- `phone` — номер привязанного мобильного телефона получателя;
- `email` — электронная почта получателя перевода.

Присутствует для исходящих переводов другим пользователям.

##### sender?

> `optional` **sender?**: `string`

Defined in: [src/api.types.ts:225](https://github.com/AlexXanderGrib/yoomoney-sdk/blob/main/src/api.types.ts#L225)

Номер счета отправителя перевода. Присутствует для входящих переводов от других пользователей.

##### status

> **status**: `"success"` \| `"refused"` \| `"in_progress"`

Defined in: [src/api.types.ts:168](https://github.com/AlexXanderGrib/yoomoney-sdk/blob/main/src/api.types.ts#L168)

Статус платежа (перевода). Может принимать следующие значения:
- `success` — платеж завершен успешно;
- `refused` — платеж отвергнут получателем или отменен отправителем;
- `in_progress` — платеж не завершен, перевод не принят получателем или ожидает ввода кода протекции.

##### title

> **title**: `string`

Defined in: [src/api.types.ts:249](https://github.com/AlexXanderGrib/yoomoney-sdk/blob/main/src/api.types.ts#L249)

Краткое описание операции (название магазина или источник пополнения).

##### type

> **type**: `"payment-shop"` \| `"outgoing-transfer"` \| `"deposition"` \| `"incoming-transfer"` \| `"incoming-transfer-protected"`

Defined in: [src/api.types.ts:262](https://github.com/AlexXanderGrib/yoomoney-sdk/blob/main/src/api.types.ts#L262)

Тип операции. Возможные значения:
- `payment-shop` — исходящий платеж в магазин;
- `outgoing-transfer` — исходящий P2P-перевод любого типа;
- `deposition` — зачисление;
- `incoming-transfer` — входящий перевод.
Для старых операций сохранено значение `incoming-transfer-protected`.

***

### OperationDetailsParameters

> **OperationDetailsParameters** = `object`

Defined in: [src/api.types.ts:278](https://github.com/AlexXanderGrib/yoomoney-sdk/blob/main/src/api.types.ts#L278)

#### Indexable

> \[`key`: `string`\]: `any`

#### Properties

##### operation\_id

> **operation\_id**: `string`

Defined in: [src/api.types.ts:282](https://github.com/AlexXanderGrib/yoomoney-sdk/blob/main/src/api.types.ts#L282)

Идентификатор операции. Значение параметра следует указывать как значение параметра `operation_id` ответа метода [operation-history](https://yoomoney.ru/docs/wallet/user-account/operation-history#response) или значение поля `payment_id` ответа метода [process-payment](https://yoomoney.ru/docs/wallet/process-payments/process-payment#response), если запрашивается история счета плательщика.

***

### OperationHistoryParameters

> **OperationHistoryParameters** = `object`

Defined in: [src/api.types.ts:93](https://github.com/AlexXanderGrib/yoomoney-sdk/blob/main/src/api.types.ts#L93)

#### Indexable

> \[`key`: `string`\]: `any`

#### Properties

##### details?

> `optional` **details?**: `boolean`

Defined in: [src/api.types.ts:132](https://github.com/AlexXanderGrib/yoomoney-sdk/blob/main/src/api.types.ts#L132)

Показывать подробные детали операции. По умолчанию `false`. Для отображения деталей операции требуется наличие права `operation-details`.

##### from?

> `optional` **from?**: `string`

Defined in: [src/api.types.ts:112](https://github.com/AlexXanderGrib/yoomoney-sdk/blob/main/src/api.types.ts#L112)

Вывести операции от момента времени (операции, равные `from`, или более поздние). Если параметр отсутствует, выводятся все операции.

##### label?

> `optional` **label?**: `string`

Defined in: [src/api.types.ts:107](https://github.com/AlexXanderGrib/yoomoney-sdk/blob/main/src/api.types.ts#L107)

Отбор платежей по значению метки. Выбираются платежи, у которых указано заданное значение параметра `label` вызова [request-payment](https://yoomoney.ru/docs/wallet/process-payments/request-payment).

##### records?

> `optional` **records?**: `number`

Defined in: [src/api.types.ts:127](https://github.com/AlexXanderGrib/yoomoney-sdk/blob/main/src/api.types.ts#L127)

Количество запрашиваемых записей истории операций. Допустимые значения: от 1 до 100, по умолчанию — 30.

##### start\_record?

> `optional` **start\_record?**: `string`

Defined in: [src/api.types.ts:122](https://github.com/AlexXanderGrib/yoomoney-sdk/blob/main/src/api.types.ts#L122)

Если параметр присутствует, то будут отображены операции, начиная с номера `start_record`. Операции нумеруются с 0. [Подробнее про постраничный вывод списка](https://yoomoney.ru/docs/wallet/user-account/operation-history#filtering-logic)

##### till?

> `optional` **till?**: `string`

Defined in: [src/api.types.ts:117](https://github.com/AlexXanderGrib/yoomoney-sdk/blob/main/src/api.types.ts#L117)

Вывести операции до момента времени (операции более ранние, чем `till`). Если параметр отсутствует, выводятся все операции.

##### type?

> `optional` **type?**: `string`

Defined in: [src/api.types.ts:102](https://github.com/AlexXanderGrib/yoomoney-sdk/blob/main/src/api.types.ts#L102)

Перечень типов операций, которые требуется отобразить. Возможные значения:

- `deposition` — пополнение счета (приход);
- `payment` — платежи со счета (расход);

Типы операций перечисляются через пробел. Если параметр отсутствует, выводятся все операции.

***

### OperationHistoryResponse

> **OperationHistoryResponse** = `object`

Defined in: [src/api.types.ts:272](https://github.com/AlexXanderGrib/yoomoney-sdk/blob/main/src/api.types.ts#L272)

#### Indexable

> \[`key`: `string`\]: `any`

#### Properties

##### next\_record?

> `optional` **next\_record?**: `string`

Defined in: [src/api.types.ts:273](https://github.com/AlexXanderGrib/yoomoney-sdk/blob/main/src/api.types.ts#L273)

##### operations

> **operations**: [`Operation`](#operation)[]

Defined in: [src/api.types.ts:274](https://github.com/AlexXanderGrib/yoomoney-sdk/blob/main/src/api.types.ts#L274)

***

### P2PPaymentRequest

> **P2PPaymentRequest** = (\{ `amount`: `number`; `amount_due?`: `never`; \} \| \{ `amount?`: `never`; `amount_due`: `number`; \}) & `Pick`\<[`Operation`](#operation), `"comment"` \| `"message"`\> & `object`

Defined in: [src/api.types.ts:289](https://github.com/AlexXanderGrib/yoomoney-sdk/blob/main/src/api.types.ts#L289)

Перевод средств на счета других пользователей

#### Type Declaration

##### ~~codepro?~~

> `optional` **codepro?**: `boolean`

###### Deprecated

Переводы с кодом протекции больше не поддерживаются.

##### ~~expire\_period?~~

> `optional` **expire\_period?**: `number`

###### Deprecated

Срок протекции отсутствует в текущем API.

##### identifier\_type?

> `optional` **identifier\_type?**: `"phone"`

Для перевода по номеру телефона в примере ЮMoney указано phone.

##### label?

> `optional` **label?**: `string`

Метка платежа. Необязательный параметр.

##### pattern\_id

> **pattern\_id**: `"p2p"`

Фиксированное значение: `p2p`.

##### to

> **to**: `string`

Идентификатор получателя перевода (номер счета, номер телефона или email).

***

### ~~PhoneProviderPaymentRequest~~

> **PhoneProviderPaymentRequest** = `object`

Defined in: [src/api.types.ts:321](https://github.com/AlexXanderGrib/yoomoney-sdk/blob/main/src/api.types.ts#L321)

#### Deprecated

Шаблон phone-topup не описан в актуальном справочнике ЮMoney.

#### Indexable

> \[`key`: `string`\]: `any`

#### Properties

##### ~~amount~~

> **amount**: `number`

Defined in: [src/api.types.ts:337](https://github.com/AlexXanderGrib/yoomoney-sdk/blob/main/src/api.types.ts#L337)

Сумма платежа. С этой суммы может быть взята комиссия, размер комиссии зависит от оператора.

##### ~~pattern\_id~~

> **pattern\_id**: `"phone-topup"`

Defined in: [src/api.types.ts:325](https://github.com/AlexXanderGrib/yoomoney-sdk/blob/main/src/api.types.ts#L325)

Фиксированное значение: `phone-topup`

##### ~~phone-number~~

> **phone-number**: `string`

Defined in: [src/api.types.ts:332](https://github.com/AlexXanderGrib/yoomoney-sdk/blob/main/src/api.types.ts#L332)

Номер телефона в формате [ITU-T E.164](http://www.itu.int/rec/T-REC-E.164), полный номер, начиная с 7.

Поддерживаются номера только российских сотовых операторов. Пример: `79219990099`

***

### ProcessPaymentParameters

> **ProcessPaymentParameters** = `object`

Defined in: [src/api.types.ts:439](https://github.com/AlexXanderGrib/yoomoney-sdk/blob/main/src/api.types.ts#L439)

#### Indexable

> \[`key`: `string`\]: `any`

#### Properties

##### csc?

> `optional` **csc?**: `string`

Defined in: [src/api.types.ts:457](https://github.com/AlexXanderGrib/yoomoney-sdk/blob/main/src/api.types.ts#L457)

Card Security Code, CVV2/CVC2-код привязанной банковской карты пользователя. Параметр следует указывать только при платеже с привязанной банковской карты.

##### ext\_auth\_fail\_uri?

> `optional` **ext\_auth\_fail\_uri?**: `string`

Defined in: [src/api.types.ts:467](https://github.com/AlexXanderGrib/yoomoney-sdk/blob/main/src/api.types.ts#L467)

Адрес страницы возврата при отказе в аутентификации платежа банковской картой по 3‑D Secure. Указывается, если приложение поддерживает аутентификацию по 3‑D Secure. Обязательный параметр для такой аутентификации.

##### ext\_auth\_success\_uri?

> `optional` **ext\_auth\_success\_uri?**: `string`

Defined in: [src/api.types.ts:462](https://github.com/AlexXanderGrib/yoomoney-sdk/blob/main/src/api.types.ts#L462)

Адрес страницы возврата при успехе аутентификации платежа банковской картой по 3‑D Secure. Указывается, если приложение поддерживает аутентификацию по 3‑D Secure. Обязательный параметр для такой аутентификации.

##### money\_source?

> `optional` **money\_source?**: `string`

Defined in: [src/api.types.ts:452](https://github.com/AlexXanderGrib/yoomoney-sdk/blob/main/src/api.types.ts#L452)

Запрашиваемый метод проведения платежа:
- `wallet` — со счета пользователя
- идентификатор привязанной к счету карты (значение поля `id` описания [банковской карты](https://yoomoney.ru/docs/wallet/process-payments/request-payment#response-payment-methods))

По умолчанию: `wallet`

##### request\_id

> **request\_id**: `string`

Defined in: [src/api.types.ts:443](https://github.com/AlexXanderGrib/yoomoney-sdk/blob/main/src/api.types.ts#L443)

Идентификатор запроса, полученный из ответа метода [request-payment](https://yoomoney.ru/docs/wallet/process-payments/request-payment#response).

***

### ProcessPaymentResponse

> **ProcessPaymentResponse** = `object`

Defined in: [src/api.types.ts:472](https://github.com/AlexXanderGrib/yoomoney-sdk/blob/main/src/api.types.ts#L472)

#### Indexable

> \[`key`: `string`\]: `any`

#### Properties

##### account\_unblock\_uri?

> `optional` **account\_unblock\_uri?**: `string`

Defined in: [src/api.types.ts:526](https://github.com/AlexXanderGrib/yoomoney-sdk/blob/main/src/api.types.ts#L526)

Адрес, на который необходимо отправить пользователя для разблокировки счета. Поле присутствует в случае ошибки `account_blocked`.

##### acs\_params?

> `optional` **acs\_params?**: `Record`\<`string`, `string`\>

Defined in: [src/api.types.ts:535](https://github.com/AlexXanderGrib/yoomoney-sdk/blob/main/src/api.types.ts#L535)

Параметры аутентификации карты по 3‑D Secure в формате коллекции «имя-значение». Поле присутствует, если для завершения транзакции с использованием банковской карты требуется аутентификация по 3‑D Secure.

##### acs\_uri?

> `optional` **acs\_uri?**: `string`

Defined in: [src/api.types.ts:531](https://github.com/AlexXanderGrib/yoomoney-sdk/blob/main/src/api.types.ts#L531)

Адрес страницы аутентификации банковской карты по 3‑D Secure на стороне банка-эмитента. Поле присутствует, если для завершения транзакции с использованием банковской карты требуется аутентификация по 3‑D Secure.

##### balance?

> `optional` **balance?**: `number`

Defined in: [src/api.types.ts:501](https://github.com/AlexXanderGrib/yoomoney-sdk/blob/main/src/api.types.ts#L501)

Текущий баланс счета пользователя. Присутствует при выполнении следующих условий:
- метод выполнен успешно;
- токен авторизации обладает правом `account-info`.

##### credit\_amount?

> `optional` **credit\_amount?**: `number`

Defined in: [src/api.types.ts:521](https://github.com/AlexXanderGrib/yoomoney-sdk/blob/main/src/api.types.ts#L521)

Сумма, поступившая на счет получателя. Присутствует при успешном переводе средств на счет другого пользователя ЮMoney.

##### digital\_goods?

> `optional` **digital\_goods?**: `DigitalGoodsDescription`

Defined in: [src/api.types.ts:545](https://github.com/AlexXanderGrib/yoomoney-sdk/blob/main/src/api.types.ts#L545)

Данные о цифровом товаре (пин-коды и бонусы игр, iTunes, Xbox etc). Поле присутствует при успешном платеже в магазины цифровых товаров.

##### error?

> `optional` **error?**: `string`

Defined in: [src/api.types.ts:489](https://github.com/AlexXanderGrib/yoomoney-sdk/blob/main/src/api.types.ts#L489)

[Код ошибки](https://yoomoney.ru/docs/wallet/process-payments/request-payment#errors) при проведении платежа (пояснение к полю `status`). Присутствует только при ошибках.

**Фактически: `never`. В случае ошибки, клиент API кидает ошибку `YMApiError`, которая содержит `code` - код ошибки из поля `error` и ответ целиком в поле `response`**

##### invoice\_id?

> `optional` **invoice\_id?**: `string`

Defined in: [src/api.types.ts:506](https://github.com/AlexXanderGrib/yoomoney-sdk/blob/main/src/api.types.ts#L506)

Номер транзакции магазина в ЮMoney. Присутствует при успешном выполнении платежа в магазин.

##### next\_retry?

> `optional` **next\_retry?**: `number`

Defined in: [src/api.types.ts:540](https://github.com/AlexXanderGrib/yoomoney-sdk/blob/main/src/api.types.ts#L540)

Рекомендуемое время, спустя которое следует повторить запрос, в миллисекундах. Поле присутствует при `status=in_progress`.

##### payee?

> `optional` **payee?**: `string`

Defined in: [src/api.types.ts:516](https://github.com/AlexXanderGrib/yoomoney-sdk/blob/main/src/api.types.ts#L516)

Номер счета получателя. Присутствует при успешном переводе средств на счет другого пользователя ЮMoney.

##### payer?

> `optional` **payer?**: `string`

Defined in: [src/api.types.ts:511](https://github.com/AlexXanderGrib/yoomoney-sdk/blob/main/src/api.types.ts#L511)

Номер счета плательщика. Присутствует при успешном переводе средств на счет другого пользователя ЮMoney.

##### payment\_id?

> `optional` **payment\_id?**: `string`

Defined in: [src/api.types.ts:494](https://github.com/AlexXanderGrib/yoomoney-sdk/blob/main/src/api.types.ts#L494)

Идентификатор проведенного платежа. Присутствует только при успешном выполнении метода. Этот параметр соответствует параметру `operation_id` в методах [operation-history](https://yoomoney.ru/docs/wallet/user-account/operation-history) и [operation-details](https://yoomoney.ru/docs/wallet/user-account/operation-details) истории плательщика.

##### status

> **status**: `"success"` \| `"refused"` \| `"in_progress"` \| `"ext_auth_required"` \| `string` & `object`

Defined in: [src/api.types.ts:481](https://github.com/AlexXanderGrib/yoomoney-sdk/blob/main/src/api.types.ts#L481)

Код результата выполнения операции. Возможные значения:
- `success` — успешное выполнение (платеж проведен). Это конечное состояние платежа.
- `refused` — отказ в проведении платежа. Причина отказа возвращается в поле error. Это конечное состояние платежа.
- `in_progress` — авторизация платежа не завершена. Приложению следует повторить запрос с теми же параметрами спустя некоторое время.
- `ext_auth_required` — для завершения авторизации платежа с использованием банковской карты требуется аутентификация по технологии 3‑D Secure.
- все прочие значения — состояние платежа неизвестно. Приложению следует повторить запрос с теми же параметрами спустя некоторое время.

***

### RequestPaymentMoneySource

> **RequestPaymentMoneySource** = `object`

Defined in: [src/api.types.ts:345](https://github.com/AlexXanderGrib/yoomoney-sdk/blob/main/src/api.types.ts#L345)

#### Properties

##### cards?

> `optional` **cards?**: `object`

Defined in: [src/api.types.ts:352](https://github.com/AlexXanderGrib/yoomoney-sdk/blob/main/src/api.types.ts#L352)

###### allowed

> **allowed**: `boolean`

Признак того, что данный метод платежа разрешен пользователем.

###### csc\_required?

> `optional` **csc\_required?**: `boolean`

Признак необходимости требования CVV2/CVC2 кода для авторизации оплаты по банковской карте.

###### items?

> `optional` **items?**: (`Partial`\<`AccountLinkedCard`\> & `object`)[]

##### wallet?

> `optional` **wallet?**: `object`

Defined in: [src/api.types.ts:346](https://github.com/AlexXanderGrib/yoomoney-sdk/blob/main/src/api.types.ts#L346)

###### allowed

> **allowed**: `boolean`

Признак того, что данный метод платежа разрешен пользователем.

***

### RequestPaymentParameters

> **RequestPaymentParameters** = [`P2PPaymentRequest`](#p2ppaymentrequest) \| [`PhoneProviderPaymentRequest`](#phoneproviderpaymentrequest) \| \{\[`key`: `string`\]: `string`; `pattern_id`: `string`; \}

Defined in: [src/api.types.ts:340](https://github.com/AlexXanderGrib/yoomoney-sdk/blob/main/src/api.types.ts#L340)

***

### RequestPaymentResponse

> **RequestPaymentResponse** = `BaseApiErrors` & `object`

Defined in: [src/api.types.ts:386](https://github.com/AlexXanderGrib/yoomoney-sdk/blob/main/src/api.types.ts#L386)

#### Type Declaration

##### account\_unblock\_uri?

> `optional` **account\_unblock\_uri?**: `string`

Адрес, на который необходимо отправить пользователя для разблокировки счета. Поле присутствует в случае ошибки `account_blocked`.

##### balance?

> `optional` **balance?**: `number`

Текущий баланс счета пользователя. Присутствует при выполнении следующих условий:
- метод выполнен успешно;
- токен авторизации обладает правом `account-info`.

##### contract\_amount

> **contract\_amount**: `number`

Сумма к списанию со счета в валюте счета плательщика (столько заплатит пользователь вместе с комиссией). Присутствует при успешном выполнении метода или ошибке `not_enough_funds`.

##### ext\_action\_uri?

> `optional` **ext\_action\_uri?**: `string`

Адрес, на который необходимо отправить пользователя для совершения необходимых действий в случае ошибки `ext_action_required`.

##### money\_source

> **money\_source**: [`RequestPaymentMoneySource`](#requestpaymentmoneysource)

Доступные для приложения методы проведения платежа, [см. Доступные методы платежа](https://yoomoney.ru/docs/wallet/process-payments/request-payment#response-payment-methods). Присутствует только при успешном выполнении метода.

##### ~~protection\_code?~~

> `optional` **protection\_code?**: `string`

###### Deprecated

Только для старых переводов с кодом протекции.

##### recipient\_account\_status?

> `optional` **recipient\_account\_status?**: [`AccountInfoResponse`](#accountinforesponse)\[`"account_status"`\]

Статус пользователя. Возможные значения:
- `anonymous` — анонимный счет;
- `named` — именной счет;
- `identified` — идентифицированный счет

##### recipient\_account\_type?

> `optional` **recipient\_account\_type?**: [`AccountInfoResponse`](#accountinforesponse)\[`"account_type"`\]

[Тип счета получателя](https://yoomoney.ru/docs/wallet/process-payments/request-payment#response-recipient). Параметр присутствует при успешном выполнении метода в случае перевода средств на счет в ЮMoney другого пользователя.

##### request\_id

> **request\_id**: `string`

Идентификатор запроса платежа. Присутствует только при успешном выполнении метода.
