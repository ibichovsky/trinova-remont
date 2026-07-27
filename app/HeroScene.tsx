"use client";

import { useEffect, useState } from "react";
import { HeroAtmosphere } from "./HeroAtmosphere";
import { Logo } from "@/src/components/Logo";
import { business } from "@/src/config/business";
import { contacts, createWhatsAppLink } from "@/src/config/contacts";
import { navigation } from "@/src/config/navigation";

const estimateMessage =
  "Здравствуйте! Хочу получить предварительную оценку комплексного ремонта квартиры.";

export function HeroScene() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [showPrelude, setShowPrelude] = useState(false);

  useEffect(() => {
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const compact = window.matchMedia("(max-width: 620px)").matches;
    const alreadySeen = window.sessionStorage.getItem("trinova-intro-seen");
    if (reducedMotion || compact || alreadySeen) return;

    let hideTimer = 0;
    const frame = requestAnimationFrame(() => {
      window.sessionStorage.setItem("trinova-intro-seen", "1");
      setShowPrelude(true);
      hideTimer = window.setTimeout(() => setShowPrelude(false), 2100);
    });

    return () => {
      cancelAnimationFrame(frame);
      window.clearTimeout(hideTimer);
    };
  }, []);

  useEffect(() => {
    const updateHeader = () => setScrolled(window.scrollY > 56);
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

  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      {showPrelude ? (
        <div className="prelude" aria-hidden="true">
          <div className="prelude__ambient" />
          <div className="prelude__line" />
          <div className="prelude__portal">
            <div className="prelude__light" />
            <div className="prelude__frame" />
            <div className="prelude__door">
              <span />
            </div>
            <div className="prelude__floor">
              <span />
              <span />
              <span />
            </div>
          </div>
          <div className="prelude__identity">
            <Logo variant="light" mode="compact" />
            <span>Входим в пространство</span>
          </div>
        </div>
      ) : null}

      <header
        className={`site-header ${scrolled ? "is-compact" : ""} ${
          showPrelude ? "is-intro-playing" : "is-intro-skipped"
        }`}
      >
        <div className="site-header__shell wrap">
          <a
            className="header-brand"
            href="#top"
            aria-label="TRINOVA — наверх"
            onClick={closeMenu}
          >
            <Logo variant="light" mode="header" />
          </a>

          <nav className="desktop-nav" aria-label="Основная навигация">
            {navigation.map((item) => (
              <a key={item.href} href={item.href}>
                {item.label}
              </a>
            ))}
          </nav>

          <div className="header-actions">
            <a className="header-phone" href={contacts.phoneHref}>
              {contacts.phone}
            </a>
            <a className="header-cta" href="#cost">
              Обсудить квартиру
            </a>
          </div>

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
            className={`mobile-menu ${menuOpen ? "is-open" : ""}`}
            id="mobile-navigation"
          >
            <div className="mobile-menu__head">
              <Logo variant="light" mode="mobile" />
              <span>{business.region}</span>
            </div>
            <nav aria-label="Мобильная навигация">
              {navigation.map((item, index) => (
                <a key={item.href} href={item.href} onClick={closeMenu}>
                  <span>0{index + 1}</span>
                  {item.label}
                </a>
              ))}
            </nav>
            <div className="mobile-menu__contact">
              <a href={contacts.phoneHref}>{contacts.phone}</a>
              <a
                href={createWhatsAppLink(estimateMessage)}
                target="_blank"
                rel="noreferrer"
              >
                WhatsApp
              </a>
            </div>
          </div>
        </div>
      </header>

      <section
        className={`hero ${
          showPrelude ? "is-intro-playing" : "is-intro-skipped"
        }`}
        id="top"
      >
        <HeroAtmosphere />
        <div className="hero__grain" aria-hidden="true" />

        <div className="hero-room" aria-hidden="true">
          <div className="hero-room__ceiling" />
          <div className="hero-room__wall hero-room__wall--left" />
          <div className="hero-room__wall hero-room__wall--right" />
          <div className="hero-room__floor" />
          <div className="hero-doorway">
            <div className="hero-doorway__glow" />
            <div className="hero-doorway__frame" />
            <div className="hero-doorway__door">
              <span />
            </div>
          </div>
          <div className="hero-room__finish hero-room__finish--floor" />
          <div className="hero-room__finish hero-room__finish--kitchen">
            <span />
            <span />
            <span />
          </div>
        </div>

        <div className="hero__content wrap">
          <div className="hero__brand">
            <Logo variant="light" mode="full" />
          </div>

          <div className="hero__copy">
            <p className="eyebrow eyebrow--dark hero__eyebrow">
              <span>Москва · Химки</span>
              Комплексный ремонт квартир
            </p>
            <h1>
              От white box
              <span>до готового жилья</span>
            </h1>
            <p className="hero__lead">
              Отделка, двери, сантехника, кухня, гардеробные, мебель и
              подключение техники — одной командой.
            </p>
            <p className="hero__support">
              Берём квартиру на стадии white box и доводим её до состояния, в
              котором можно расставлять личные вещи и заезжать жить.
            </p>
            <div className="hero__actions">
              <a className="button button--gold" href="#cost">
                Рассчитать стоимость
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
        </div>

        <div className="hero__footer wrap" aria-hidden="true">
          <div className="hero__proof">
            <span>Отделка</span>
            <span>Монтаж</span>
            <span>Мебель</span>
            <span>Подключение</span>
          </div>
          <span className="scroll-cue">
            <i />
            Пройти весь цикл
          </span>
        </div>
      </section>
    </>
  );
}
