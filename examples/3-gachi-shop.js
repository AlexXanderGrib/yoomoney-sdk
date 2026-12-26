import express from "express";
import {
  YMPaymentFormBuilder,
  YMNotificationChecker,
  YMNotificationError
} from "yoomoney-sdk";

const app = express();

// YOOMONEY_SECRET - Секрет для проверки подлинности из настроек уведомлений
if (!process.env.YOOMONEY_SECRET || !process.env.YOOMONEY_WALLET) {
  throw new Error("Задайте YOOMONEY_SECRET и YOOMONEY_WALLET");
}
const notificationChecker = new YMNotificationChecker(process.env.YOOMONEY_SECRET);

const port = Number(process.env.PORT || 3000);

app.get("/pay", (_req, res) => {
  const builder = new YMPaymentFormBuilder({
    // Сумма списания в рублях
    sum: 300,

    // Номер кошелька получателя (ваш)
    receiver: process.env.YOOMONEY_WALLET,

    // Добавляем метку, чтобы потом вычленить в уведомлении
    label: "payment-001",

    // Делаем перенаправление, чтобы пользователь вернулся в магазин
    // после покупки
    successURL: `http://localhost:${port}/success`
  });

  res.writeHead(200, "OK", {
    "Content-Type": "text/html; charset=utf-8"
  });

  res.end(builder.buildHtml(true)); // true = делаем полную страничку, а не только форму
});

app.get("/success", (_req, res) => {
  // Тут никакой логики особо быть не может, факт прихода платежа
  // надо обрабатывать слушая уведомления
  res.end("Спасибо за покупку!");
});

// УВЕДОМЛЕНИЯ

// Идём на https://yoomoney.ru/transfer/myservices/http-notification
// И вписываем туда этот URL на домене, чтобы получить уведомления.
// Секрет для проверки подлинности от туда делаем переменной окружения

// Пример DEV: https://aboba.ngrok.io/yoomoney/secret-path/notification
// Пример PROD: https://myshop.ru/yoomoney/secret-path/notification
app.post(
  "/yoomoney/secret-path/notification",
  // Параметр `memo=false` отключает запоминание обработанных уведомлений
  // Он по умолчанию включён, но для тестирования на localhost'е
  // где вы можете кидать одно и то же уведомление несколько раз
  // лучше выключить
  notificationChecker.middleware({ memo: false }, (req, res) => {
    // В рабочем магазине проверьте сумму и метку заказа. Обрабатывайте
    // каждый operation_id только один раз, в том числе после перезапуска.
    if (!req.body.test_notification) {
      console.log("Получен перевод", {
        operationId: req.body.operation_id,
        label: req.body.label
      });
    }

    res.writeHead(200, "OK", { "Content-Type": "text/plain" });
    res.end("ok");
  })
);

app.use((error, _req, res, next) => {
  if (error instanceof YMNotificationError) {
    // Кто-то попытался отправить фальшивое уведомление об оплате
    return res.sendStatus(400);
  }

  return next(error);
});

app.listen(port);
