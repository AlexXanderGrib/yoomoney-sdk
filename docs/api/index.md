[**YooMoney SDK**](README.md)

***

[YooMoney SDK](README.md) / index

# index

## Type Aliases

### FetchOptions

> **FetchOptions** = `Omit`\<`RequestInit`, `"method"` \| `"body"` \| `"dispatcher"`\> & `object`

Defined in: [src/fetch.ts:19](https://github.com/AlexXanderGrib/yoomoney-sdk/blob/main/src/fetch.ts#L19)

Параметры встроенного fetch. Метод, тело формы и заголовок авторизации
API задаёт SDK. Поддержка dispatcher зависит от реализации fetch.

#### Type Declaration

##### dispatcher?

> `optional` **dispatcher?**: `object`

Совместимый с Undici объект. SDK передаёт его без изменений.

###### dispatcher.dispatch()

> **dispatch**(...`args`): `boolean`

###### Parameters

###### args

...`never`[]

###### Returns

`boolean`

##### timeout?

> `optional` **timeout?**: `number`

Таймаут в миллисекундах. Отсчёт начинается заново для каждого запроса.

## References

### AccountInfoResponse

Re-exports [AccountInfoResponse](api.types.md#accountinforesponse)

***

### API

Re-exports [API](api.md#api)

***

### APIOptions

Re-exports [APIOptions](api.md#apioptions)

***

### Auth

Re-exports [Auth](auth.md#auth)

***

### AuthOptions

Re-exports [AuthOptions](auth.md#authoptions)

***

### AuthScope

Re-exports [AuthScope](auth.md#authscope-1)

***

### FormConfig

Re-exports [FormConfig](payment-form-builder.md#formconfig)

***

### FormPaymentType

Renames and re-exports [PaymentType](payment-form-builder.md#paymenttype-2)

***

### IncomingTransferAcceptParameters

Re-exports [IncomingTransferAcceptParameters](api.types.md#incomingtransferacceptparameters)

***

### IncomingTransferAcceptResponse

Re-exports [IncomingTransferAcceptResponse](api.types.md#incomingtransferacceptresponse)

***

### IncomingTransferRejectParameters

Re-exports [IncomingTransferRejectParameters](api.types.md#incomingtransferrejectparameters)

***

### IncomingTransferRejectResponse

Re-exports [IncomingTransferRejectResponse](api.types.md#incomingtransferrejectresponse)

***

### NotificationChecker

Re-exports [NotificationChecker](notifications.md#notificationchecker)

***

### NotificationDTO

Re-exports [NotificationDTO](notifications.md#notificationdto)

***

### Operation

Re-exports [Operation](api.types.md#operation)

***

### OperationDetailsParameters

Re-exports [OperationDetailsParameters](api.types.md#operationdetailsparameters)

***

### OperationHistoryParameters

Re-exports [OperationHistoryParameters](api.types.md#operationhistoryparameters)

***

### OperationHistoryResponse

Re-exports [OperationHistoryResponse](api.types.md#operationhistoryresponse)

***

### P2PPaymentRequest

Re-exports [P2PPaymentRequest](api.types.md#p2ppaymentrequest)

***

### PaymentFormBuilder

Re-exports [PaymentFormBuilder](payment-form-builder.md#paymentformbuilder)

***

### PaymentType

Re-exports [PaymentType](payment-form-builder.md#paymenttype-2)

***

### PhoneProviderPaymentRequest

Re-exports [PhoneProviderPaymentRequest](api.types.md#phoneproviderpaymentrequest)

***

### ProcessPaymentParameters

Re-exports [ProcessPaymentParameters](api.types.md#processpaymentparameters)

***

### ProcessPaymentResponse

Re-exports [ProcessPaymentResponse](api.types.md#processpaymentresponse)

***

### QuickPayForm

Re-exports [QuickPayForm](payment-form-builder.md#quickpayform-2)

***

### RequestPaymentMoneySource

Re-exports [RequestPaymentMoneySource](api.types.md#requestpaymentmoneysource)

***

### RequestPaymentParameters

Re-exports [RequestPaymentParameters](api.types.md#requestpaymentparameters)

***

### RequestPaymentResponse

Re-exports [RequestPaymentResponse](api.types.md#requestpaymentresponse)

***

### YMApi

Renames and re-exports [API](api.md#api)

***

### YMApiError

Re-exports [YMApiError](api.md#ymapierror)

***

### YMApiVoidResponseError

Re-exports [YMApiVoidResponseError](api.md#ymapivoidresponseerror)

***

### YMAuth

Renames and re-exports [Auth](auth.md#auth)

***

### YMAuthError

Re-exports [YMAuthError](auth.md#ymautherror)

***

### YMFormConfig

Renames and re-exports [FormConfig](payment-form-builder.md#formconfig)

***

### YMFormPaymentType

Renames and re-exports [PaymentType](payment-form-builder.md#paymenttype-2)

***

### YMNotificationChecker

Renames and re-exports [NotificationChecker](notifications.md#notificationchecker)

***

### YMNotificationDTO

Renames and re-exports [NotificationDTO](notifications.md#notificationdto)

***

### YMNotificationError

Re-exports [YMNotificationError](notifications.md#ymnotificationerror)

***

### YMPaymentFormBuilder

Renames and re-exports [PaymentFormBuilder](payment-form-builder.md#paymentformbuilder)
