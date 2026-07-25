import { HeroScene } from "./HeroScene";
import { MotionOrchestrator } from "./MotionOrchestrator";
import { Logo } from "@/src/components/Logo";
import { business } from "@/src/config/business";
import { contacts, createWhatsAppLink } from "@/src/config/contacts";

const services = [
  {
    number: "01",
    title: "Комплексный ремонт",
    text: "Полный цикл чистовых и монтажных работ — от подготовленной квартиры до готового пространства.",
    tags: ["Чистовая отделка", "Завершающие работы"],
  },
  {
    number: "02",
    title: "Двери и сантехника",
    text: "Установка межкомнатных дверей и выполнение сантехнических работ в общей последовательности ремонта.",
    tags: ["Межкомнатные двери", "Сантехника"],
  },
  {
    number: "03",
    title: "Кухня и техника",
    text: "Установка и подключение кухни, а также подключение бытовой техники после завершения отделки.",
    tags: ["Кухня", "Бытовая техника"],
  },
  {
    number: "04",
    title: "Мебель и хранение",
    text: "Сборка мебели и гардеробных, чтобы квартира была готова к повседневной жизни.",
    tags: ["Гардеробные", "Сборка мебели"],
  },
  {
    number: "05",
    title: "Материалы и комплектация",
    text: "Помогаем с подбором материалов, мебели и практичной комплектации под согласованный бюджет.",
    tags: ["Подбор", "Комплектация"],
  },
];

const process = [
  {
    number: "01",
    title: "Знакомимся с задачей",
    text: "Обсуждаем квартиру, состав семьи, ожидания, приоритеты и ориентиры по бюджету.",
  },
  {
    number: "02",
    title: "Смотрим объект",
    text: "Оцениваем состояние white box и уточняем фактический перечень необходимых работ.",
  },
  {
    number: "03",
    title: "Формируем смету",
    text: "Фиксируем состав работ, обсуждаем материалы и предлагаем варианты комплектации.",
  },
  {
    number: "04",
    title: "Выполняем работы",
    text: "Ведём отделку в понятной последовательности и заранее согласовываем изменения.",
  },
  {
    number: "05",
    title: "Собираем и подключаем",
    text: "Устанавливаем двери, кухню, сантехнику, мебель и подключаем бытовую технику.",
  },
  {
    number: "06",
    title: "Передаём квартиру",
    text: "Проверяем результат вместе — квартира готова к расстановке личных вещей и заезду.",
  },
];

const benefits = [
  {
    number: "01",
    title: "От white box до готового жилья",
    text: "Берём квартиру после базовой подготовки и выполняем весь комплекс работ до полностью готового результата.",
  },
  {
    number: "02",
    title: "Одна команда",
    text: "Клиенту не нужно искать и координировать отдельных мастеров.",
  },
  {
    number: "03",
    title: "Свои специалисты",
    text: "Основные работы выполняют мастера, которые уже взаимодействуют друг с другом.",
  },
  {
    number: "04",
    title: "Понятная смета",
    text: "Фиксируем перечень работ и согласовываем изменения до их выполнения.",
  },
  {
    number: "05",
    title: "Выгодная комплектация",
    text: "Помогаем подобрать материалы и мебель на разумных условиях.",
  },
  {
    number: "06",
    title: "Подход под бюджет",
    text: "Предлагаем практичный, оптимальный или индивидуальный вариант комплектации.",
  },
];

const futureCaseDetails = [
  "Площадь",
  "Город",
  "Сроки",
  "Перечень работ",
  "Материалы",
  "Мебель",
  "Итоговая стоимость",
  "Отзыв клиента",
];

const estimateMessage =
  "Здравствуйте! Хочу получить предварительный расчёт комплексного ремонта квартиры.";

export default function Home() {
  return (
    <main>
      <MotionOrchestrator />
      <HeroScene />

      <div className="space-threshold space-threshold--light" aria-hidden="true">
        <span />
      </div>

      <section className="spatial-section services" id="services">
        <div className="section-plan section-plan--light" aria-hidden="true" />
        <div className="zone-index" aria-hidden="true">
          02 · Состав пространства
        </div>
        <div className="wrap">
          <div className="section-heading section-heading--split" data-reveal>
            <div>
              <p className="zone-label">
                <span>02</span>
                Что входит
              </p>
              <h2>Одна команда собирает квартиру целиком</h2>
            </div>
            <p>
              Отделка, монтаж и финальные бытовые работы выстроены в одной
              последовательности. Состав работ определяем под конкретную
              квартиру — без неподтверждённых услуг.
            </p>
          </div>

          <div className="services-grid">
            {services.map((service) => (
              <article
                className="service-card"
                key={service.number}
                data-reveal
              >
                <span className="service-card__number">{service.number}</span>
                <div className="service-card__body">
                  <h3>{service.title}</h3>
                  <p>{service.text}</p>
                </div>
                <div className="tag-list">
                  {service.tags.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <div className="space-threshold space-threshold--dark" aria-hidden="true">
        <span />
      </div>

      <section className="spatial-section process" id="process">
        <div className="process__light" aria-hidden="true" />
        <div className="section-plan section-plan--dark" aria-hidden="true" />
        <div className="zone-index zone-index--dark" aria-hidden="true">
          03 · Маршрут ремонта
        </div>
        <div className="wrap">
          <div
            className="section-heading section-heading--split section-heading--dark"
            data-reveal
          >
            <div>
              <p className="zone-label zone-label--dark">
                <span>03</span>
                Понятный процесс
              </p>
              <h2>Движение от задачи к готовому жилью</h2>
            </div>
            <p>
              Клиенту не нужно соединять отдельных мастеров в один процесс.
              Ведём объект последовательно и заранее согласовываем изменения.
            </p>
          </div>

          <div className="process-layout">
            <div className="process-corridor" aria-hidden="true">
              <span />
              <span />
              <span />
              <span />
            </div>
            <div className="process-list">
              {process.map((step) => (
                <article className="process-step" key={step.number} data-reveal>
                  <span>{step.number}</span>
                  <h3>{step.title}</h3>
                  <p>{step.text}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <div className="space-threshold space-threshold--light" aria-hidden="true">
        <span />
      </div>

      <section className="spatial-section cost" id="cost">
        <div className="section-plan section-plan--light" aria-hidden="true" />
        <div className="zone-index" aria-hidden="true">
          04 · Ориентир по стоимости
        </div>
        <div className="wrap">
          <div className="cost__layout">
            <div className="cost__intro" data-reveal>
              <p className="zone-label">
                <span>04</span>
                Стоимость
              </p>
              <h2>Рассчитаем по вашей квартире и задачам</h2>
              <p>
                Итог зависит от площади, состояния white box, состава работ,
                выбранных материалов, мебели и техники. Поэтому не называем
                усреднённую цифру без исходных данных.
              </p>
              <div className="cost__actions">
                <a
                  className="button button--ink"
                  href={createWhatsAppLink(estimateMessage)}
                  target="_blank"
                  rel="noreferrer"
                >
                  Обсудить расчёт
                </a>
                <a className="quiet-link quiet-link--ink" href={contacts.phoneHref}>
                  {contacts.phone}
                </a>
              </div>
            </div>

            <div className="estimate-card" data-reveal>
              <div className="estimate-card__head">
                <span>Для предварительной оценки</span>
                <Logo variant="dark" mode="compact" />
              </div>
              <ol>
                <li>
                  <span>01</span>
                  <div>
                    <h3>Площадь и адрес</h3>
                    <p>Город, площадь квартиры и планировка.</p>
                  </div>
                </li>
                <li>
                  <span>02</span>
                  <div>
                    <h3>Состояние white box</h3>
                    <p>Фотографии или короткое видео текущего состояния.</p>
                  </div>
                </li>
                <li>
                  <span>03</span>
                  <div>
                    <h3>Желаемый результат</h3>
                    <p>Что нужно установить, собрать и подключить.</p>
                  </div>
                </li>
              </ol>
              <p className="estimate-card__note">
                После знакомства уточним детали и предложим понятный следующий
                шаг.
              </p>
            </div>
          </div>

          <div className="principles">
            <div className="principles__heading" data-reveal>
              <p className="zone-label">
                <span>04.1</span>
                Принципы работы
              </p>
              <h2>Спокойная работа.<br />Комплексный результат.</h2>
            </div>
            <div className="principles__grid">
              {benefits.map((benefit) => (
                <article className="principle-card" key={benefit.number} data-reveal>
                  <span>{benefit.number}</span>
                  <h3>{benefit.title}</h3>
                  <p>{benefit.text}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <div className="space-threshold space-threshold--dark" aria-hidden="true">
        <span />
      </div>

      <section className="spatial-section portfolio" id="portfolio">
        <div className="portfolio__glow" aria-hidden="true" />
        <div className="section-plan section-plan--dark" aria-hidden="true" />
        <div className="zone-index zone-index--dark" aria-hidden="true">
          05 · Объекты
        </div>
        <div className="wrap">
          <div
            className="section-heading section-heading--split section-heading--dark"
            data-reveal
          >
            <div>
              <p className="zone-label zone-label--dark">
                <span>05</span>
                Портфолио
              </p>
              <h2>Объекты TRINOVA</h2>
            </div>
            <p>
              Сейчас мы завершаем первый объект, который станет подробным кейсом
              TRINOVA. Покажем состояние квартиры, этапы работ, принятые решения
              и итоговый результат.
            </p>
          </div>

          <article className="future-case" data-reveal>
            <div className="future-case__visuals">
              {["Фотографии до", "Процесс работ", "Фотографии после"].map(
                (label, index) => (
                  <div className="case-frame" key={label}>
                    <div className={`case-plan case-plan--${index + 1}`}>
                      <span />
                      <span />
                      <span />
                      <span />
                    </div>
                    <div className="case-frame__caption">
                      <span>0{index + 1}</span>
                      <p>{label}</p>
                    </div>
                  </div>
                ),
              )}
            </div>

            <div className="future-case__info">
              <div>
                <p className="zone-label zone-label--dark">
                  <span>01</span>
                  Первый кейс
                </p>
                <h3>Скоро покажем объект подробно</h3>
                <p>
                  Не выдаём нейтральные визуализации за выполненные работы.
                  Здесь появятся реальные фотографии и факты после завершения
                  объекта.
                </p>
              </div>
              <dl>
                {futureCaseDetails.map((item) => (
                  <div key={item}>
                    <dt>{item}</dt>
                    <dd>Добавим в кейс</dd>
                  </div>
                ))}
              </dl>
            </div>
          </article>
        </div>
      </section>

      <section className="final-cta">
        <div className="final-cta__portal" aria-hidden="true">
          <span />
          <span />
          <span />
        </div>
        <div className="wrap final-cta__content" data-reveal>
          <p className="zone-label zone-label--dark">
            <span>06</span>
            {business.region}
          </p>
          <h2>Обсудим пространство, в которое хочется заехать жить</h2>
          <p>
            Расскажите о квартире и задачах. Зададим уточняющие вопросы и
            сориентируем по дальнейшим шагам.
          </p>
          <div className="final-cta__actions">
            <a className="button button--primary" href={contacts.phoneHref}>
              Позвонить
            </a>
            <a
              className="button button--outline"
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
          <div>
            <Logo variant="light" mode="full" />
          </div>
          <nav className="footer__links" aria-label="Навигация в подвале">
            <a href="#services">Что входит</a>
            <a href="#process">Процесс</a>
            <a href="#cost">Стоимость</a>
            <a href="#portfolio">Объекты</a>
          </nav>
          <div className="footer__contacts">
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
    </main>
  );
}
