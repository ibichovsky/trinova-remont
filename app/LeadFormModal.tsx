"use client";

import {
  type FormEvent,
  type ReactNode,
  useEffect,
  useRef,
  useState,
} from "react";

const OPEN_EVENT = "trinova:open-lead-form";

type LeadFormButtonProps = {
  children: ReactNode;
  className?: string;
  onOpen?: () => void;
};

export function LeadFormButton({
  children,
  className,
  onOpen,
}: LeadFormButtonProps) {
  return (
    <button
      className={className}
      type="button"
      onClick={() => {
        onOpen?.();
        window.dispatchEvent(new Event(OPEN_EVENT));
      }}
    >
      {children}
    </button>
  );
}

export function LeadFormModal() {
  const [open, setOpen] = useState(false);
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">(
    "idle",
  );
  const [error, setError] = useState("");
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const show = () => {
      setStatus("idle");
      setError("");
      setOpen(true);
    };

    window.addEventListener(OPEN_EVENT, show);
    return () => window.removeEventListener(OPEN_EVENT, show);
  }, []);

  useEffect(() => {
    if (!open) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };

    window.addEventListener("keydown", closeOnEscape);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", closeOnEscape);
    };
  }, [open]);

  async function submitLead(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("sending");
    setError("");

    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form));

    try {
      const response = await fetch("/api/lead", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(data),
      });

      const result = (await response.json().catch(() => null)) as
        | { message?: string }
        | null;

      if (!response.ok) {
        throw new Error(result?.message || "Не удалось отправить заявку.");
      }

      form.reset();
      setStatus("sent");
    } catch (cause) {
      setStatus("error");
      setError(
        cause instanceof Error
          ? cause.message
          : "Не удалось отправить заявку. Попробуйте ещё раз.",
      );
    }
  }

  if (!open) return null;

  return (
    <div
      className="lead-modal"
      role="presentation"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) setOpen(false);
      }}
    >
      <section
        className="lead-modal__panel"
        role="dialog"
        aria-modal="true"
        aria-labelledby="lead-form-title"
      >
        <button
          className="lead-modal__close"
          type="button"
          aria-label="Закрыть форму"
          ref={closeButtonRef}
          onClick={() => setOpen(false)}
        >
          <span />
          <span />
        </button>

        {status === "sent" ? (
          <div className="lead-modal__success" aria-live="polite">
            <span>Заявка отправлена</span>
            <h2>Спасибо. Мы получили ваши данные.</h2>
            <p>Команда TRINOVA свяжется с вами и уточнит детали квартиры.</p>
            <button
              className="button button--gold"
              type="button"
              onClick={() => setOpen(false)}
            >
              Закрыть
            </button>
          </div>
        ) : (
          <>
            <div className="lead-modal__intro">
              <p className="eyebrow eyebrow--dark">
                <span>TRINOVA</span>
                Москва · Химки
              </p>
              <h2 id="lead-form-title">Расскажите о квартире</h2>
              <p>
                Оставьте контакты и исходные данные. Мы изучим заявку и
                свяжемся с вами, чтобы обсудить следующий шаг.
              </p>
            </div>

            <form className="lead-form" onSubmit={submitLead}>
              <div className="lead-form__grid">
                <label>
                  <span>Как к вам обращаться *</span>
                  <input
                    name="name"
                    type="text"
                    autoComplete="name"
                    minLength={2}
                    maxLength={80}
                    required
                    placeholder="Имя"
                  />
                </label>
                <label>
                  <span>Телефон для связи *</span>
                  <input
                    name="phone"
                    type="tel"
                    autoComplete="tel"
                    inputMode="tel"
                    minLength={10}
                    maxLength={30}
                    required
                    placeholder="+7 999 000-00-00"
                  />
                </label>
                <label>
                  <span>Город или район</span>
                  <input
                    name="location"
                    type="text"
                    maxLength={80}
                    placeholder="Москва, Химки"
                  />
                </label>
                <label>
                  <span>Площадь квартиры</span>
                  <input
                    name="area"
                    type="text"
                    inputMode="decimal"
                    maxLength={20}
                    placeholder="Например, 62 м²"
                  />
                </label>
              </div>

              <label>
                <span>Что нужно сделать</span>
                <textarea
                  name="message"
                  rows={4}
                  maxLength={1200}
                  placeholder="Опишите состояние квартиры и желаемый результат"
                />
              </label>

              <label className="lead-form__consent">
                <input name="consent" type="checkbox" value="yes" required />
                <span>
                  Согласен на обработку указанных данных и получение звонка по
                  этой заявке.
                </span>
              </label>

              <label className="lead-form__honeypot" aria-hidden="true">
                Компания
                <input name="company" type="text" tabIndex={-1} autoComplete="off" />
              </label>

              {status === "error" && (
                <p className="lead-form__error" role="alert">
                  {error}
                </p>
              )}

              <button
                className="button button--gold lead-form__submit"
                type="submit"
                disabled={status === "sending"}
              >
                {status === "sending" ? "Отправляем…" : "Отправить заявку"}
              </button>
            </form>
          </>
        )}
      </section>
    </div>
  );
}
