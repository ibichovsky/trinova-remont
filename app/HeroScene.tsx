"use client";

import { type MouseEvent, useEffect, useState } from "react";
import { Logo } from "@/src/components/Logo";
import { business } from "@/src/config/business";
import { navigation } from "@/src/config/navigation";
import { LeadFormButton } from "./LeadFormModal";

export function HeroScene() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const updateHeader = () => setScrolled(window.scrollY > 56);
    updateHeader();
    window.addEventListener("scroll", updateHeader, { passive: true });
    return () => window.removeEventListener("scroll", updateHeader);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  const goToCost = (event: MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();

    const costSection = document.getElementById("cost");
    if (!costSection) return;

    const scroll = () => {
      const header = document.querySelector<HTMLElement>(".site-header");
      const headerOffset = header?.offsetHeight ?? 0;
      const top =
        window.scrollY + costSection.getBoundingClientRect().top - headerOffset;
      const root = document.documentElement;
      const previousScrollBehavior = root.style.scrollBehavior;

      root.style.scrollBehavior = "auto";
      window.history.pushState(null, "", "#cost");
      window.scrollTo({ top: Math.max(0, top), behavior: "auto" });
      requestAnimationFrame(() => {
        root.style.scrollBehavior = previousScrollBehavior;
      });
    };

    if (menuOpen) {
      setMenuOpen(false);
      requestAnimationFrame(() => requestAnimationFrame(scroll));
      return;
    }

    scroll();
  };

  return (
    <>
      <header
        className={`site-header is-intro-skipped ${scrolled ? "is-compact" : ""}`}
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
              <a
                key={item.href}
                href={item.href}
                onClick={item.href === "#cost" ? goToCost : undefined}
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="header-actions">
            <LeadFormButton className="header-cta">
              Обсудить квартиру
            </LeadFormButton>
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
                <a
                  key={item.href}
                  href={item.href}
                  onClick={item.href === "#cost" ? goToCost : closeMenu}
                >
                  <span>0{index + 1}</span>
                  {item.label}
                </a>
              ))}
            </nav>
            <div className="mobile-menu__contact">
              <LeadFormButton onOpen={closeMenu}>
                Оставить заявку
              </LeadFormButton>
            </div>
          </div>
        </div>
      </header>

      <section className="hero is-intro-skipped" id="top">
        <div className="hero__media" aria-hidden="true">
          <picture>
            <source
              media="(max-width: 620px)"
              srcSet="/images/trinova-hero-mobile-v2.webp"
            />
            <img
              alt=""
              decoding="async"
              fetchPriority="high"
              src="/images/trinova-hero-v2.webp"
            />
          </picture>
        </div>
        <div className="hero__grain" aria-hidden="true" />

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
              <a
                className="button button--gold"
                href="#cost"
                onClick={goToCost}
              >
                Рассчитать стоимость
              </a>
              <LeadFormButton className="button button--glass">
                Оставить заявку
              </LeadFormButton>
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
