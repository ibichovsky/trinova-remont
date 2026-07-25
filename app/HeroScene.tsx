"use client";

import { useEffect, useState, type PointerEvent } from "react";
import { Logo } from "@/src/components/Logo";
import { business } from "@/src/config/business";
import { contacts, createWhatsAppLink } from "@/src/config/contacts";

const navItems = [
  { label: "Что входит", href: "#services" },
  { label: "Процесс", href: "#process" },
  { label: "Стоимость", href: "#cost" },
  { label: "Объекты", href: "#portfolio" },
];

export function HeroScene() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const updateHeader = () => setScrolled(window.scrollY > 48);
    updateHeader();
    window.addEventListener("scroll", updateHeader, { passive: true });
    return () => window.removeEventListener("scroll", updateHeader);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const handlePointerMove = (event: PointerEvent<HTMLElement>) => {
    const bounds = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width - 0.5;
    const y = (event.clientY - bounds.top) / bounds.height - 0.5;
    event.currentTarget.style.setProperty("--cursor-x", `${x * 24}px`);
    event.currentTarget.style.setProperty("--cursor-y", `${y * 16}px`);
  };

  const closeMenu = () => setMenuOpen(false);
  const estimateMessage =
    "Здравствуйте! Хочу обсудить расчёт комплексного ремонта квартиры.";

  return (
    <>
      <div className="intro-sequence" aria-hidden="true">
        <div className="intro-sequence__grain" />
        <div className="intro-portal">
          <div className="intro-portal__light" />
          <div className="intro-portal__frame" />
          <div className="intro-portal__door">
            <span />
          </div>
        </div>
        <div className="intro-plan">
          <span />
          <span />
          <span />
          <span />
          <span />
        </div>
        <p className="intro-sequence__label">Вход в пространство</p>
      </div>

      <header
        className={`site-header ${scrolled ? "site-header--compact" : ""}`}
      >
        <div className="site-header__shell wrap">
          <a href="#top" aria-label="TRINOVA — наверх" onClick={closeMenu}>
            <Logo variant="light" mode="header" />
          </a>

          <nav className="desktop-nav" aria-label="Основная навигация">
            {navItems.map((item) => (
              <a key={item.href} href={item.href}>
                {item.label}
              </a>
            ))}
          </nav>

          <a className="header-phone" href={contacts.phoneHref}>
            <span>Связаться</span>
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
            <Logo variant="light" mode="mobile" />
            <nav aria-label="Мобильная навигация">
              {navItems.map((item, index) => (
                <a key={item.href} href={item.href} onClick={closeMenu}>
                  <span>0{index + 1}</span>
                  {item.label}
                </a>
              ))}
            </nav>
            <div className="mobile-menu__contact">
              <span>{business.region}</span>
              <a href={contacts.phoneHref}>{contacts.phone}</a>
            </div>
          </div>
        </div>
      </header>

      <section
        className="hero"
        id="top"
        onPointerMove={handlePointerMove}
      >
        <div className="hero__atmosphere" aria-hidden="true" />
        <div className="hero__glow" aria-hidden="true" />
        <div className="hero__grid" aria-hidden="true" />

        <div className="hero__architecture" aria-hidden="true">
          <span className="arch-line arch-line--one" />
          <span className="arch-line arch-line--two" />
          <span className="arch-line arch-line--three" />
          <span className="arch-line arch-line--four" />
          <span className="arch-door" />
        </div>

        <div className="hero__content wrap">
          <div className="hero__identity">
            <Logo variant="light" mode="full" />
          </div>

          <div className="hero__copy">
            <p className="zone-label">
              <span>01</span>
              Вход · {business.region}
            </p>
            <h1>
              Комплексный ремонт квартир
              <span>от white box до готового жилья</span>
            </h1>
            <div className="hero__description">
              <p>
                Отделка, двери, сантехника, кухня, гардеробные, мебель и
                подключение техники — одной командой.
              </p>
              <p>
                Берём квартиру на стадии white box и доводим её до состояния,
                в котором можно расставлять личные вещи и заезжать жить.
              </p>
            </div>
            <div className="hero__actions">
              <a className="button button--primary" href="#cost">
                Рассчитать стоимость
              </a>
              <a className="button button--outline" href={contacts.phoneHref}>
                Позвонить
              </a>
              <a
                className="quiet-link"
                href={createWhatsAppLink(estimateMessage)}
                target="_blank"
                rel="noreferrer"
              >
                Написать в WhatsApp
              </a>
            </div>
          </div>
        </div>

        <div className="hero__baseline wrap" aria-hidden="true">
          <span>Пространство для жизни</span>
          <span className="hero__scroll">Продолжить внутрь</span>
        </div>
      </section>
    </>
  );
}
