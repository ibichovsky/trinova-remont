/* eslint-disable @next/next/no-img-element -- pre-compressed editorial assets */

import { HeroScene } from "./HeroScene";
import { MotionOrchestrator } from "./MotionOrchestrator";
import { RepairStory } from "./RepairStory";
import { Logo } from "@/src/components/Logo";
import { business } from "@/src/config/business";
import { contacts, createWhatsAppLink } from "@/src/config/contacts";
import { navigation } from "@/src/config/navigation";
import { processSteps } from "@/src/config/process";
import { pricingGroups, pricingSteps } from "@/src/config/pricing";
import {
  futureCaseDetails,
  futureCaseSlots,
} from "@/src/config/portfolio";
import {
  materialOptions,
  transformationSteps,
} from "@/src/config/services";
import { seo } from "@/src/config/seo";

const estimateMessage =
  "Здравствуйте! Хочу получить предварительную оценку комплексного ремонта квартиры.";

const structuredData = {
  "@context": "https://schema.org",
  "@type": "HomeAndConstructionBusiness",
  name: business.name,
  description: seo.description,
  url: seo.fallbackOrigin,
  telephone: contacts.phone,
  areaServed: [
    {
      "@type": "City",
      name: "Москва",
    },
    {
      "@type": "City",
      name: "Химки",
    },
  ],
  slogan: business.slogan,
  priceRange: "По индивидуальной смете",
  serviceType: [
    "Комплексный ремонт квартир",
    "Чистовая отделка",
    "Установка дверей",
    "Сантехнические работы",
    "Установка кухни",
    "Сборка мебели",
    "Подключение бытовой техники",
  ],
};

export default function Home() {
  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <MotionOrchestrator />
      <HeroScene />

      <section className="transformation" aria-labelledby="transformation-title">
        <div className="transformation__glow" aria-hidden="true" />
        <div className="wrap">
          <div className="section-intro section-intro--wide" data-reveal>
            <p className="eyebrow">
              <span>01</span>
              От white box до готового жилья
            </p>
            <h2 id="transformation-title">
              Не отдельные работы.
              <span>Цельный результат.</span>
            </h2>
            <p>
              Квартира проходит один понятный маршрут — от подготовленной базы
              до пространства, в котором всё установлено, собрано и
              подключено.
            </p>
          </div>

          <div className="transformation-track">
            <div className="transformation-track__line" aria-hidden="true">
              <span />
            </div>
            {transformationSteps.map((step, index) => (
              <article className="transformation-step" key={step.key} data-reveal>
                <div className="transformation-step__visual" aria-hidden="true">
                  <img alt="" decoding="async" loading="lazy" src={step.image} />
                  <i>{String(index + 1).padStart(2, "0")}</i>
                </div>
                <p>{step.label}</p>
                <h3>{step.title}</h3>
                <span>{step.text}</span>
              </article>
            ))}
          </div>
        </div>
      </section>

      <RepairStory />

      <section className="one-team" id="team">
        <div className="one-team__wash" aria-hidden="true" />
        <div className="wrap">
          <div className="section-intro section-intro--split" data-reveal>
            <div>
              <p className="eyebrow">
                <span>03</span>
                Одна команда
              </p>
              <h2>Весь результат — в одних руках</h2>
            </div>
            <p>
              Вам не нужно самостоятельно соединять разных специалистов и
              следить, чтобы каждый следующий этап совпал с предыдущим.
            </p>
          </div>

          <div className="comparison" data-reveal>
            <article className="comparison__fragmented">
              <p>Разрозненный процесс</p>
              <div className="fragment-cloud">
                {[
                  "Отделочник",
                  "Сантехник",
                  "Двери",
                  "Кухня",
                  "Мебель",
                  "Техника",
                ].map((item, index) => (
                  <span key={item}>
                    <i>{String(index + 1).padStart(2, "0")}</i>
                    {item}
                    <small>отдельный график</small>
                  </span>
                ))}
              </div>
              <span className="comparison__caption">
                Несколько графиков, зон ответственности и точек контроля
              </span>
            </article>

            <div className="comparison__bridge" aria-hidden="true">
              <span />
              <i>TRINOVA</i>
            </div>

            <article className="comparison__unified">
              <Logo variant="dark" mode="compact" />
              <p>Одна команда</p>
              <h3>Одна команда — один готовый результат</h3>
              <ol className="unified-flow">
                {["Осмотр", "Смета", "Работы", "Передача"].map(
                  (item, index) => (
                    <li key={item}>
                      <span>{String(index + 1).padStart(2, "0")}</span>
                      {item}
                    </li>
                  ),
                )}
              </ol>
              <span className="comparison__caption">
                Согласованная последовательность и понятный контакт по объекту
              </span>
            </article>
          </div>

          <div className="benefit-strip">
            {[
              {
                title: "Свои специалисты",
                text: "Основные работы выполняют мастера, которые уже взаимодействуют друг с другом.",
              },
              {
                title: "Понятная смета",
                text: "Фиксируем перечень работ и согласовываем изменения до их выполнения.",
              },
              {
                title: "Подход под бюджет",
                text: "Предлагаем практичный, оптимальный или индивидуальный вариант комплектации.",
              },
            ].map((benefit, index) => (
              <article key={benefit.title} data-reveal>
                <span>0{index + 1}</span>
                <h3>{benefit.title}</h3>
                <p>{benefit.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="materials" aria-labelledby="materials-title">
        <div className="materials__backdrop" aria-hidden="true">
          <span />
          <span />
          <span />
        </div>
        <div className="wrap materials__layout">
          <div className="materials__copy" data-reveal>
            <p className="eyebrow eyebrow--dark">
              <span>04</span>
              Материалы и комплектация
            </p>
            <h2 id="materials-title">
              Красиво — не значит переплачивать
            </h2>
            <p>
              Помогаем подобрать материалы и мебель, предлагаем решения под
              бюджет и по отдельным категориям — более выгодные условия.
            </p>
            <p>
              Смотрим не на отдельный образец, а на то, как материалы, мебель и
              бытовые сценарии будут работать вместе.
            </p>
          </div>

          <div className="material-stack">
            {materialOptions.map((option, index) => (
              <article
                className={`material-card material-card--${option.tone}`}
                key={option.name}
                data-reveal
              >
                <div className="material-card__sample" aria-hidden="true">
                  <span />
                </div>
                <div>
                  <span>0{index + 1}</span>
                  <h3>{option.name}</h3>
                  <p>{option.note}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="workflow" id="process">
        <div className="wrap">
          <div className="section-intro section-intro--split" data-reveal>
            <div>
              <p className="eyebrow eyebrow--dark">
                <span>05</span>
                Как проходит работа
              </p>
              <h2>Понятный маршрут без лишнего шума</h2>
            </div>
            <p>
              Каждый следующий шаг начинается после уточнения исходных данных и
              согласования состава работ.
            </p>
          </div>

          <div className="workflow-line" aria-hidden="true">
            <span />
          </div>
          <ol className="workflow-list">
            {processSteps.map((step) => (
              <li key={step.number} data-reveal>
                <span className="workflow-list__number">{step.number}</span>
                <div>
                  <h3>{step.title}</h3>
                  <p>{step.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="pricing" id="cost">
        <div className="pricing__light" aria-hidden="true" />
        <div className="wrap pricing__layout">
          <div className="pricing__copy" data-reveal>
            <p className="eyebrow eyebrow--dark">
              <span>06</span>
              Стоимость
            </p>
            <h2>Стоимость рассчитывается под конкретную квартиру</h2>
            <p>
              Мы не называем случайную цену за квадратный метр. Предварительная
              оценка появляется после знакомства с объектом и задачами.
            </p>
            <div className="pricing__actions">
              <a
                className="button button--gold"
                href={createWhatsAppLink(estimateMessage)}
                target="_blank"
                rel="noreferrer"
              >
                Получить предварительную оценку
              </a>
              <a className="text-action" href={contacts.phoneHref}>
                {contacts.phone}
              </a>
            </div>
          </div>

          <div className="pricing__factors" data-reveal>
            <p>Как формируется стоимость</p>
            <ol className="pricing-steps">
              {pricingSteps.map((step, index) => (
                <li key={step.title}>
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  <div>
                    <strong>{step.title}</strong>
                    <small>{step.text}</small>
                  </div>
                </li>
              ))}
            </ol>
            <div className="pricing-groups">
              <span>На расчёт влияют</span>
              <div>
                {pricingGroups.map((group) => (
                  <i key={group}>{group}</i>
                ))}
              </div>
            </div>
            <span className="pricing__note">
              Предварительная оценка — по фото и планировке. Смета — после
              осмотра и согласования состава работ.
            </span>
          </div>
        </div>
      </section>

      <section className="portfolio" id="portfolio">
        <div className="portfolio__glow" aria-hidden="true" />
        <div className="wrap">
          <div className="section-intro section-intro--split" data-reveal>
            <div>
              <p className="eyebrow eyebrow--dark">
                <span>07</span>
                Объекты TRINOVA
              </p>
              <h2>Первый объект скоро появится здесь</h2>
            </div>
            <p>
              Сейчас мы завершаем первый объект, который станет подробным кейсом
              TRINOVA. Покажем состояние квартиры, этапы работ, принятые решения
              и итоговый результат.
            </p>
          </div>

          <div className="case-preview" data-reveal>
            <div className="case-preview__visuals">
              {futureCaseSlots.map((slot, index) => (
                <div className={`case-slot case-slot--${index + 1}`} key={slot.label}>
                  <div className="case-slot__texture" aria-hidden="true">
                    <span />
                    <span />
                    <span />
                  </div>
                  <p>
                    <span>{slot.number}</span>
                    {slot.label}
                  </p>
                </div>
              ))}
            </div>

            <div className="case-preview__facts">
              <div>
                <span>Честное портфолио</span>
                <h3>Только реальные фотографии и факты</h3>
                <p>
                  Не выдаём визуализации или чужие интерьеры за выполненные
                  работы.
                </p>
              </div>
              <dl>
                {futureCaseDetails.map((item) => (
                  <div key={item}>
                    <dt>{item}</dt>
                    <dd>Добавим после завершения</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </section>

      <section className="final-cta">
        <div className="final-cta__media" aria-hidden="true">
          <img
            alt=""
            decoding="async"
            loading="lazy"
            src="/images/cycle-ready-v3.webp"
          />
        </div>
        <div className="wrap final-cta__content" data-reveal>
          <Logo variant="light" mode="compact" />
          <p className="eyebrow eyebrow--dark">
            <span>{business.region}</span>
            Начнём с вашей квартиры
          </p>
          <h2>Расскажите о квартире — подготовим предварительную оценку</h2>
          <p>
            Пришлите площадь, фото и пожелания — предварительно оценим объём
            работ и предложим следующие шаги.
          </p>
          <div className="final-cta__actions">
            <a
              className="button button--gold"
              href={createWhatsAppLink(estimateMessage)}
              target="_blank"
              rel="noreferrer"
            >
              Оставить заявку
            </a>
            <a className="button button--glass" href={contacts.phoneHref}>
              Позвонить
            </a>
            <a
              className="text-action"
              href={createWhatsAppLink(estimateMessage)}
              target="_blank"
              rel="noreferrer"
            >
              Написать в WhatsApp
            </a>
          </div>
        </div>
      </section>

      <footer className="footer">
        <div className="wrap footer__main">
          <Logo variant="light" mode="full" />
          <nav aria-label="Навигация в подвале">
            {navigation.map((item) => (
              <a key={item.href} href={item.href}>
                {item.label}
              </a>
            ))}
          </nav>
          <div className="footer__contact">
            <span>Связаться</span>
            <a href={contacts.phoneHref}>{contacts.phone}</a>
            <a href={contacts.whatsapp} target="_blank" rel="noreferrer">
              WhatsApp
            </a>
          </div>
        </div>
        <div className="wrap footer__bottom">
          <span>© {new Date().getFullYear()} TRINOVA</span>
          <span>Комплексный ремонт квартир</span>
          <span>{business.region}</span>
        </div>
      </footer>

      <div className="mobile-contact-bar" aria-label="Быстрые контакты">
        <a href={contacts.phoneHref}>Позвонить</a>
        <a
          href={createWhatsAppLink(estimateMessage)}
          target="_blank"
          rel="noreferrer"
        >
          WhatsApp
        </a>
      </div>
    </main>
  );
}
