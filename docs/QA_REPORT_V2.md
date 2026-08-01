# TRINOVA — QA report V2

Дата: 1 августа 2026

## Результат

Релизный кандидат принят. Procedural Three.js-сцена удалена; новый полный цикл работает как premium 2.5D storytelling на адаптивных архитектурных кадрах.

## Два визуальных цикла

### Цикл 1

- Desktop 1440×900: hero, начало цикла, сантехника, кухня, готовность.
- Mobile 390×844: hero, этап сантехники.
- Найдено: mobile hero был слишком тёмным; объектная сцена почти не читалась.
- Исправлено: отдельный mobile crop, более точная экспозиция и mobile-композиция.

### Цикл 2

- Повторно проверены desktop ключевые этапы и mobile hero/сантехника.
- Desktop: реальные двери, ванная зона, кухня, хранение, мебель и техника читаются без подписи.
- Mobile: все девять этапов доступны как stacked scene-panels; sticky отключён.
- Горизонтального переполнения нет: `scrollWidth` не превышает viewport content width.
- Console errors/warnings: 0.

## Техническая проверка

- `pnpm run build`: passed.
- `pnpm run lint`: passed, 0 warnings.
- `node --test tests/rendered-html.test.mjs`: 2/2 passed.
- `three` и `@types/three`: удалены из package manifest и lockfile.
- `RepairScene3D.tsx` и `HeroAtmosphere.tsx`: удалены.
- Reduced motion: история переходит в последовательный режим и не теряет этапы.

## Снимки

Все файлы находятся в `docs/qa-screenshots/v2/`:

- `desktop-1440x900-hero-cycle-v2.png`
- `desktop-1440x900-cycle-start-v2.png`
- `desktop-1440x900-stage-05-v2.png`
- `desktop-1440x900-stage-06-v2.png`
- `desktop-1440x900-stage-09-v2.png`
- `mobile-390x844-hero-v2-final.png`
- `mobile-390x844-stage-05-v2-final.png`

## Остаточные риски

- Процессные кадры являются брендовой визуализацией, а не портфолио; на странице это подписано явно.
- Master renders намеренно повторяются в смежных этапах, но каждый этап имеет отдельный объектный crop, фокус и набор материальных признаков.
