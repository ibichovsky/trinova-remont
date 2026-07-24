"use client";

import { useState, type PointerEvent } from "react";
import { Logo } from "@/src/components/Logo";
import { business } from "@/src/config/business";
import { contacts, createWhatsAppLink } from "@/src/config/contacts";

const navItems = [
  { label: "Услуги", href: "#services" },
  { label: "Процесс", href: "#process" },
  { label: "Объекты", href: "#portfolio" },
  { label: "Стоимость", href: "#cost" },
];

export function HeroScene() {
  const [menuOpen, setMenuOpen] = useState(false);

  const handlePointerMove = (event: PointerEvent<HTMLElement>) => {
    const bounds = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width - 0.5;
    const y = (event.clientY - bounds.top) / bounds.height - 0.5;
    event.currentTarget.style.setProperty("--cursor-x", `${x * 18}px`);
    event.currentTarget.style.setProperty("--cursor-y", `${y * 12}px`);
  };

  const closeMenu = () => setMenuOpen(false);
  const estimateMessage =
    "Здравствуйте! Хочу обсудить расчёт комплексного ремонта квартиры.";

  return (
    <section className="hero" onPointerMove={handlePointerMove}>
      <div className="hero__grid" aria-hidden="true" />
      <div className="hero__plan hero__plan--back" aria-hidden="true">
        <span className="plan-line plan-line--v1" />
        <span className="plan-line plan-line--v2" />
        <span className="plan-line plan-line--h1" />
        <span className="plan-line plan-line--h2" />
        <span className="plan-line plan-line--door" />
      </div>
      <div className="hero__plan hero__plan--gold" aria-hidden="true">
        <span className="plan-line plan-line--v1" />
        <span className="plan-line plan-line--v2" />
        <span className="plan-line plan-line--h1" />
        <span className="plan-line plan-line--h2" />
        <span className="plan-line plan-line--door" />
      </div>

      <header className="site-header wrap">
        <a href="#top" className="site-header__logo" aria-label="TRINOVA — наверх">
          <Logo variant="light" />
        </a>

        <nav className="desktop-nav" aria-label="Основная навигация">
          {navItems.map((item) => (
            <a key={item.href} href={item.href}>
              {item.label}
            </a>
          ))}
        </nav>

        <a className="header-phone" href={contacts.phoneHref}>
          {contacts.phone}
        </a>

        <button
          className="menu-toggle"
          type="button"
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          aria-label={menuOpen ? "Закрыть меню" : "Открыть меню"}
          onClick={() => setMenuOpen((value) => !value)}
        >
          <span />
          <span />
        </button>

        <div
          className={`mobile-menu ${menuOpen ? "mobile-menu--open" : ""}`}
          id="mobile-navigation"
        >
          <Logo compact variant="light" />
          <nav aria-label="Мобильная навигация">
            {navItems.map((item) => (
              <a key={item.href} href={item.href} onClick={closeMenu}>
                {item.label}
              </a>
            ))}
          </nav>
          <a href={contacts.phoneHref}>{contacts.phone}</a>
        </div>
      </header>

      <div className="hero__content wrap" id="top">
        <div className="hero__brand-intro">
          <div className="hero-mark" aria-hidden="true">
            <span className="hero-mark__roof" />
            <span className="hero-mark__t" />
            <span className="hero-mark__n" />
          </div>
          <div>
            <p className="hero__brand-name">{business.name}</p>
            <p className="hero__slogan">{business.slogan}</p>
          </div>
        </div>

        <div className="hero__offer">
          <p className="eyebrow eyebrow--light">{business.region}</p>
          <h1>
            Комплексный ремонт квартир
            <span>от white box до готового жилья</span>
          </h1>
          <p className="hero__lead">
            Отделка, двери, сантехника, кухня, гардеробные, мебель и
            подключение техники — одной командой.
          </p>
          <p className="hero__note">
            Берём квартиру на стадии white box и доводим её до состояния, в
            котором можно расставлять личные вещи и заезжать жить.
          </p>
          <div className="hero__actions">
            <a className="button button--accent" href="#cost">
              Рассчитать стоимость
              <span aria-hidden="true">↗</span>
            </a>
            <a className="button button--ghost" href={contacts.phoneHref}>
              Позвонить
            </a>
            <a
              className="text-link"
              href={createWhatsAppLink(estimateMessage)}
              target="_blank"
              rel="noreferrer"
            >
              Написать в WhatsApp
              <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>
      </div>

      <div className="hero__footer wrap" aria-hidden="true">
        <span>Комплексный результат</span>
        <span className="hero__scroll">
          Листайте
          <i />
        </span>
      </div>
    </section>
  );
}
