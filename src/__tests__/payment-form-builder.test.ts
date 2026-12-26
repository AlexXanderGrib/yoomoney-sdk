import { test, describe, expect } from "vitest";
import { PaymentFormBuilder, PaymentType } from "../payment-form-builder.js";
import { testHtml } from "./html.js";

describe(PaymentFormBuilder.name, () => {
  test("Only documented fields are sent by default", () => {
    const builder = new PaymentFormBuilder({ receiver: "4100", sum: 10.5 });
    const html = builder.buildHtml();
    expect(html).toContain(
      '<form method="POST" action="https://yoomoney.ru/quickpay/confirm"'
    );
    expect(html.match(/<input /g)).toHaveLength(4);
    testHtml(html, {
      receiver: "4100",
      "quickpay-form": "button",
      paymentType: "AC",
      sum: "10.5"
    });

    builder
      .setPaymentType(PaymentType.FromWallet)
      .setLabel("old")
      .setLabel('Заказ "1" & 2');
    testHtml(builder.buildHtml(), {
      paymentType: "PC",
      label: "Заказ &quot;1&quot; &amp; 2"
    });
  });

  test("Setters", () => {
    const builder = new PaymentFormBuilder();

    testHtml(builder.setAmount("1.056606").buildHtml(), { sum: "1.06" });
    testHtml(builder.setAmount(10.056).buildHtml(), { sum: "10.06" });

    {
      testHtml(builder.requireAddress().buildHtml(), { "need-address": true });
      testHtml(builder.requireAddress(true).buildHtml(), {
        "need-address": true
      });
      testHtml(builder.requireAddress(false).buildHtml(), {
        "need-address": false
      });
    }

    {
      testHtml(builder.requireEmail().buildHtml(), { "need-email": true });
      testHtml(builder.requireEmail(true).buildHtml(), {
        "need-email": true
      });
      testHtml(builder.requireEmail(false).buildHtml(), {
        "need-email": false
      });
    }

    {
      testHtml(builder.requireFio().buildHtml(), { "need-fio": true });
      testHtml(builder.requireFio(true).buildHtml(), {
        "need-fio": true
      });
      testHtml(builder.requireFio(false).buildHtml(), {
        "need-fio": false
      });
    }

    {
      testHtml(builder.requirePhone().buildHtml(), { "need-phone": true });
      testHtml(builder.requirePhone(true).buildHtml(), {
        "need-phone": true
      });
      testHtml(builder.requirePhone(false).buildHtml(), {
        "need-phone": false
      });
    }

    {
      testHtml(builder.buildHtml(), { receiver: "" });
      testHtml(builder.setReceiver(123).buildHtml(), {
        receiver: "123"
      });
      testHtml(builder.setReceiver("123").buildHtml(), {
        receiver: "123"
      });
    }

    {
      expect(builder.buildHtml()).not.toContain('name="successURL"');
      testHtml(builder.setSuccessURL("https://example.com/success").buildHtml(), {
        successURL: "https://example.com/success"
      });
      testHtml(
        builder.setSuccessURL(new URL("https://example.com/success")).buildHtml(),
        {
          successURL: "https://example.com/success"
        }
      );
    }
  });
});

test("Full pages escape the form action and auto-submit only their own form", () => {
  const page = new PaymentFormBuilder(
    { receiver: "4100", sum: 2, label: '"><script>' },
    'https://example.com/?a="&b=2'
  ).buildHtml(true);
  expect(page).toMatch(/^<!DOCTYPE html>/);
  expect(page).toContain('action="https://example.com/?a=&quot;&amp;b=2"');
  expect(page).toContain('value="&quot;>&lt;script>"');
  expect(page).toContain("document.currentScript.previousElementSibling.submit()");
  expect(page).toMatch(/<\/body><\/html>$/);
});
