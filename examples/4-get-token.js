import inquirer from "inquirer";
import express from "express";
import { startTunnel } from "untun";
import { Auth, AuthScope } from "yoomoney-sdk";
import { createServer } from "node:http";

const _ = console.log.bind(console);

const app = express();
const server = createServer(app);

run();

async function run() {
  console.clear();
  _("Подключение...");

  /**
   * @type {number}
   */
  const port = await new Promise((resolve) => {
    server.listen(0, "127.0.0.1", () => {
      resolve(server.address().port);
    });
  });

  const redirectListener = "/ym";
  const tunnel = await startTunnel({ port, hostname: "127.0.0.1" });
  const url = await tunnel.getURL();
  const redirectUrl = new URL(redirectListener, url).toString();

  console.clear();
  _("Для получения токена потребуются создать или изменить приложение в YooMoney");

  const { has_app } = await inquirer.prompt({
    name: "has_app",
    message: "У вас уже есть приложение?",
    type: "select",
    choices: [
      { name: "Да", value: "yes" },
      { name: "Нет", value: "no" }
    ]
  });

  if (has_app === "no") {
    console.clear();
    _("Создание приложения (1/2):");
    _(" 1. Откройте https://yoomoney.ru/myservices/new");
    _(' 2. В поле "Название для пользователей" введите "Test"');
    _(` 3. В поле "Адрес сайта" введите "${url}"`);
    _(
      ' 4. В поле "Почта для связи" введите "test@example.com" или любую вашу почту'
    );
    _(` 5. В поле "Redirect URI" введите "${redirectUrl}"`);
    _(" 6. Можете не устанавливать логотип");
    _(' 7. Включите "Проверять подлинность приложения (OAuth2 client_secret)"');
    _(' 8. Нажмите "Всё верно" и подтвердите создание приложения');
    _();
  } else {
    console.clear();
    _("Обновление приложения (1/2):");
    _(" 1. Откройте https://yoomoney.ru/settings?w=other");
    _(
      ' 2. В секции "Подписки и доступ к кошельку" > "Мои" выберите только что созданное приложение и нажмите "Настроить"'
    );
    _(" 3. Подтвердите действие на телефоне");
    _(` 4. В поле "Адрес сайта" введите "${url}"`);
    _(` 5. В поле "Redirect URI" введите "${redirectUrl}"`);
    _(' 6. Нажмите "Всё верно" и подтвердите действие на телефоне');
    _();
  }

  await inquirer.prompt({
    name: "_",
    message: "Для продолжения нажмите Enter"
  });

  console.clear();
  _("Получение данных (2/2):");
  _(" 1. Откройте https://yoomoney.ru/settings?w=other");
  _(
    ' 2. В секции "Подписки и доступ к кошельку" > "Мои" выберите только что созданное приложение и нажмите "Настроить"'
  );
  _(" 3. Подтвердите действие на телефоне");
  _(
    ' 4. Скопируйте "Идентификатор приложения (client_id)" и "OAuth2 client_secret" в терминал'
  );

  const { clientId, clientSecret } = await inquirer.prompt([
    {
      name: "clientId",
      message: "Идентификатор приложения (client_id)",
      type: "input",
      validate(value) {
        return /^[A-F\d]{64}$/.test(value);
      }
    },
    {
      name: "clientSecret",
      message: "OAuth2 client_secret",
      type: "password",
      validate(value) {
        return /^[A-F\d]{128}$/.test(value);
      }
    }
  ]);

  console.clear();

  const auth = new Auth({ clientId, redirectUrl, clientSecret });

  app.get(redirectListener, async (req, res) => {
    res.set({ "Cache-Control": "no-store", "Referrer-Policy": "no-referrer" });
    const { code, error } = req.query;
    if (error || typeof code !== "string" || !code) {
      return res.status(400).send("Авторизация не завершена.");
    }

    try {
      const token = await auth.exchangeCode2Token(code);
      console.log("Ваш токен (сохраните его в безопасном месте):", token);
      return res.send("Токен получен. Вернитесь в терминал.");
    } catch {
      return res.status(502).send("Не удалось обменять код на токен.");
    }
  });

  while (true) {
    const { actions } = await inquirer.prompt({
      name: "actions",
      message: "Выберите действия",
      type: "checkbox",
      choices: [
        {
          name: "Выбрать права токена",
          value: "select"
        },
        {
          name: "Ввести или добавить права токена вручную",
          value: "manual"
        },
        {
          name: "Назвать токен (instance_name), чтобы не сбивать прошлые авторизации",
          value: "name"
        }
      ]
    });

    const {
      selectedScope = [],
      addedScope = [],
      instanceName
    } = await inquirer.prompt([
      {
        name: "selectedScope",
        when: actions.includes("select"),
        type: "checkbox",
        message: "Выберите права токена",
        choices: Object.values(AuthScope).filter(scope => scope !== AuthScope.IncomingTransfers)
      },
      {
        name: "addedScope",
        message: "Введите дополнительные права токена через пробел",
        type: "input",
        filter(value) {
          return value.split(/\s+/);
        },
        when: actions.includes("manual")
      },
      {
        name: "instanceName",
        message: "Введите название токена (instance_name)",
        type: "input",
        when: actions.includes("name")
      }
    ]);

    const scope = [...selectedScope, ...addedScope];

    _("Подтвердите корректность введённых данных:");
    _(` Права токена(${scope.length}): ${scope.join(", ")}`);
    _(` Имя токена(instance_name): ${instanceName}`);

    const { isCorrect } = await inquirer.prompt({
      name: "isCorrect",
      message: "Правильно?",
      type: "confirm"
    });

    if (!isCorrect) continue;

    const url = auth.getAuthUrl(scope, instanceName);

    _("\n\n URL авторизации:", url);

    const { action } = await inquirer.prompt({
      name: "action",
      type: "select",
      message: "Ожидание токена. Выберите действие",
      choices: [
        { name: "Получить новый токен", value: "new" },
        { name: "Выйти", value: "exit" }
      ]
    });

    if (action === "exit") process.exit(0);
  }
}
