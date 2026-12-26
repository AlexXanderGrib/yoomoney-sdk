import { API, type P2PPaymentRequest } from "yoomoney-sdk";

// Для перевода нужен токен с правом payment-p2p или payment.to-account.
export async function prepareTransfer(
  api: API,
  to: string,
  amountDue: number,
  label: string
) {
  // amount_due задаёт сумму к получению. Для суммы к списанию укажите вместо неё amount.
  const transfer: P2PPaymentRequest = {
    pattern_id: "p2p",
    to,
    amount_due: amountDue,
    label
  };
  const payment = await api.requestPayment(transfer);

  // Покажите пользователю получателя и сумму с комиссией перед подтверждением.
  return { requestId: payment.request_id, total: payment.contract_amount };
}

// Вызывайте только после подтверждения пользователем. Этот шаг списывает деньги.
export function confirmTransfer(api: API, requestId: string) {
  return api.processPayment({ request_id: requestId, money_source: "wallet" });
}
