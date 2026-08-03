type Env = {
  TELEGRAM_BOT_TOKEN_ACTIVE?: string;
  TELEGRAM_BOT_TOKEN?: string;
  TELEGRAM_CHAT_ID?: string;
};

type LeadPayload = {
  area?: unknown;
  company?: unknown;
  consent?: unknown;
  location?: unknown;
  message?: unknown;
  name?: unknown;
  phone?: unknown;
};

type PagesContext = {
  env: Env;
  request: Request;
};

function json(message: string, status = 200) {
  return Response.json(
    { message },
    {
      status,
      headers: {
        "cache-control": "no-store",
        "x-content-type-options": "nosniff",
      },
    },
  );
}

function clean(value: unknown, maxLength: number) {
  return typeof value === "string"
    ? value.replace(/[\u0000-\u001f\u007f]/g, " ").trim().slice(0, maxLength)
    : "";
}

function escapeHtml(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

export async function onRequestPost({ env, request }: PagesContext) {
  const requestUrl = new URL(request.url);
  const origin = request.headers.get("origin");

  if (origin && origin !== requestUrl.origin) {
    return json("Запрос отклонён.", 403);
  }

  if (!request.headers.get("content-type")?.includes("application/json")) {
    return json("Неверный формат заявки.", 415);
  }

  const contentLength = Number(request.headers.get("content-length") || 0);
  if (contentLength > 12_000) return json("Заявка слишком большая.", 413);

  let payload: LeadPayload;
  try {
    payload = (await request.json()) as LeadPayload;
  } catch {
    return json("Не удалось прочитать заявку.", 400);
  }

  if (clean(payload.company, 100)) return json("Заявка отправлена.");

  const name = clean(payload.name, 80);
  const phone = clean(payload.phone, 30);
  const location = clean(payload.location, 80);
  const area = clean(payload.area, 20);
  const message = clean(payload.message, 1200);
  const consent = clean(payload.consent, 8);
  const phoneDigits = phone.replace(/\D/g, "");

  if (name.length < 2) return json("Укажите имя.", 400);
  if (phoneDigits.length < 10 || phoneDigits.length > 15) {
    return json("Проверьте номер телефона.", 400);
  }
  if (consent !== "yes") return json("Подтвердите согласие на обработку данных.", 400);

  const botToken = env.TELEGRAM_BOT_TOKEN_ACTIVE || env.TELEGRAM_BOT_TOKEN;

  if (!botToken || !env.TELEGRAM_CHAT_ID) {
    return json("Форма временно недоступна. Попробуйте немного позже.", 503);
  }

  const lines = [
    "<b>Новая заявка с сайта TRINOVA</b>",
    "",
    `<b>Имя:</b> ${escapeHtml(name)}`,
    `<b>Телефон:</b> ${escapeHtml(phone)}`,
    `<b>Город / район:</b> ${escapeHtml(location || "не указан")}`,
    `<b>Площадь:</b> ${escapeHtml(area || "не указана")}`,
    `<b>Комментарий:</b> ${escapeHtml(message || "не указан")}`,
    "",
    `<i>${new Date().toLocaleString("ru-RU", { timeZone: "Europe/Moscow" })} · trinova-remont.pages.dev</i>`,
  ];

  let telegramResponse: Response;

  try {
    telegramResponse = await fetch(
      `https://api.telegram.org/bot${botToken}/sendMessage`,
      {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          chat_id: env.TELEGRAM_CHAT_ID,
          text: lines.join("\n"),
          parse_mode: "HTML",
          disable_web_page_preview: true,
        }),
      },
    );
  } catch {
    return json("Не удалось отправить заявку. Попробуйте ещё раз.", 502);
  }

  if (!telegramResponse.ok) {
    return json("Не удалось отправить заявку. Попробуйте ещё раз.", 502);
  }

  return json("Заявка отправлена.");
}
