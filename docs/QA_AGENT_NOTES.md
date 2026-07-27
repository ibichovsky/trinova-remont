# TRINOVA — initial frontend QA audit

Дата: 2026-07-27  
Область: `app/*.tsx`, `app/globals.css`, `package.json`, `vite.config.ts`,
`scripts/export-pages.mjs`, предоставленные пользователем скриншоты.  
Статус: initial / до повторной проверки новой реализации.

## Резюме

P0-дефекты (падение страницы, потеря данных, невозможность выполнить целевое
действие) по доступным исходникам и скриншотам не подтверждены.

Критическое для качества релиза сосредоточено в P1:

- repair-story визуально не читается как квартира и не объясняет этапы ремонта;
- модель обрезается и теряет пропорции на широком desktop;
- sticky-композиция опирается на жёсткие `vh/svh/vw` и абсолютное
  позиционирование, поэтому текст и сцена расходятся при resize и смене
  соотношения сторон;
- comparison «Одна команда» несбалансирован: левая сторона выглядит пустой,
  карточки слишком малы, контраст текста недостаточен;
- основные размеры 1366–1920 требуют отдельного композиционного QA, одного
  desktop-брейкпоинта недостаточно.

## Найденные проблемы

| ID | Severity | Секция | Проблема / свидетельство | Root cause | Proposed fix | Status |
|---|---|---|---|---|---|---|
| QA-001 | P1 | Полный цикл ремонта | На скриншоте квартира выглядит плоской панелью с геометрическими заглушками; сантехника не распознаётся | Сцена построена CSS-плоскостями и абсолютными блоками внутри одного `.apartment-model`; предметы имеют размеры в процентах от плоскости и не образуют пространственной планировки | Пересобрать сцену как осмысленную 2.5D/3D-комнату с комнатными зонами, предметными силуэтами, единым масштабом и отдельными состояниями этапов | Initial |
| QA-002 | P1 | Полный цикл ремонта | Правая/нижняя часть модели обрезана на wide desktop | `.repair-story__sticky { overflow:hidden }`, сцена вынесена вправо отрицательным `right`, модель повёрнута и масштабируется без контроля projected bounds | Рассчитывать framing по доступному прямоугольнику, ввести safe-area сцены и aspect-ratio presets; не компенсировать кадрирование отрицательными offsets | Initial |
| QA-003 | P1 | Полный цикл ремонта | Текст и сцена могут пересекаться на 1024–1366 | Интро имеет `width:min(34vw,500px)`, сцена занимает 68–72% и начинается примерно с 28–34% viewport; слои физически накладываются | Разделить sticky-кадр на явные grid-зоны; ограничить визуальный viewport справа от текста; добавить compact-landscape layout | Initial |
| QA-004 | P1 | Scroll storytelling | Этап меняется скачком и может пропускаться при быстром скролле | `Math.floor(progress * storyStages.length)` переводит непрерывный progress сразу в дискретный state; визуальные слои завязаны только на `activeStage` | Разделить continuous progress и active copy; интерполировать transform/material state, а текст переключать через устойчивые диапазоны с hysteresis | Initial |
| QA-005 | P1 | Scroll storytelling | Длина истории и положение шагов нестабильны между высотами viewport | Родитель `min-height:700vh`, шаги `72svh`, отрицательный `margin-top:-100svh`; mobile использует отдельные `610vh/61svh` | Вычислить scroll length из количества сцен и общего `--stage-vh`; отказаться от независимых магических высот; покрыть short landscape | Initial |
| QA-006 | P1 | Одна команда | Левая сторона comparison практически пустая и сильно легче правой | `fragment-cloud` — пустой контейнер 260px с шестью маленькими absolute-chip; правая сторона содержит крупный заголовок и тёмную массу | Сделать явную диаграмму разрозненного процесса: подрядчики, линии, сроки, точки ответственности; выровнять информационную плотность колонок | Initial |
| QA-007 | P1 | Responsive / wide screens | На 1600–1920 композиция распадается и остаются нефункциональные пустые зоны | Контейнер до 1480px сочетается с секционными gaps `8–10vw`, абсолютными объектами и заголовками до 6.9rem; отсутствуют wide/ultrawide правила | Ввести max content width и max visual width отдельно; добавить диапазоны 1440–1599 и 1600+; ограничить gaps и текстовые measure | Initial |
| QA-008 | P1 | Mobile / landscape | На 1024×768 и мобильных возможна потеря части sticky-сцены | Основной breakpoint зависит только от ширины; высота/соотношение сторон почти не учитываются, sticky всегда `100svh` | Добавить `max-height` и `orientation:landscape` правила либо отказаться от sticky на коротких viewport | Initial |
| QA-009 | P2 | Типографика | Меню, статусы, подписи и карточки читаются слишком мелко | Много значений `0.55–0.68rem`; на скриншотах desktop они визуально близки к 9–10px | Установить минимум 12px для служебных подписей и 14–16px для смыслового текста; fluid type tokens через `clamp()` | Initial |
| QA-010 | P2 | Типографика | Заголовки занимают чрезмерную долю экрана | Общий selector задаёт `clamp(3.4rem,6vw,6.9rem)`, локально до 5.8vw/6.6rem без ограничения числа строк | Развести display/section/card scale; ограничить max-width и использовать `clamp()` с меньшим fluid slope | Initial |
| QA-011 | P2 | Контраст | Серые подписи на графитовом и бежевом фоне недостаточно контрастны | Цвета `#67625d`, `#777169`, `#8e8982` плюс размеры ниже 0.8rem | Проверить WCAG contrast; поднять light text и размер, декоративные подписи не использовать для важной информации | Initial |
| QA-012 | P2 | Prelude | Повторный вход всегда блокирует контент примерно на четыре секунды | Prelude запускается CSS-анимацией при каждом mount, нет session-state/skip control | Показывать один раз за сессию, добавить пропуск, мгновенно отключать при reduced-motion и возврате из bfcache | Initial |
| QA-013 | P2 | Mobile menu | Возможен конфликт scroll lock с другими состояниями/восстановлением страницы | Компонент напрямую перезаписывает `document.body.style.overflow`, не сохраняет прежнее значение | Сохранять исходное значение или управлять lock через класс/утилиту с reference counting | Initial |
| QA-014 | P2 | Reveal | Контент может остаться скрытым при ошибке/недоступности IntersectionObserver | `.motion-ready` ставится до создания observer, нет feature fallback | Проверять поддержку API до включения hidden state; при ошибке немедленно раскрывать все элементы | Initial |
| QA-015 | P2 | WebGL | При отказе WebGL фон становится пустым без диагностируемого fallback | `getContext`, shader compile/link failures завершают effect молча; canvas остаётся | Дать CSS fallback class/background; логировать только development; проверять compile/link info log | Initial |
| QA-016 | P2 | WebGL | Не обработаны context lost/restored и изменение media queries после mount | Нет `webglcontextlost/restored`; `compact` и `reducedMotion` вычисляются один раз | Добавить lifecycle handlers; подписки на media-query change; пересоздание/остановка renderer без утечки | Initial |
| QA-017 | P2 | WebGL performance | `resize()` вызывается каждый animation frame и читает layout | На каждом RAF читаются `canvas.clientWidth/clientHeight`, затем возможно меняется backing store | Использовать `ResizeObserver`; в RAF только uniforms/draw; при hidden tab останавливать цикл | Initial |
| QA-018 | P2 | Header/mobile menu | Скрытое меню остаётся в DOM как полноэкранный fixed-layer | Меняются opacity/pointer-events, но отсутствуют `visibility/inert`; фокус может уйти в скрытые ссылки | Добавить `inert`, focus trap/restore, Escape close и синхронную visibility transition | Initial |
| QA-019 | P2 | Build/export | Тесты проверяют только наличие строк и ассетов, но не responsive/JS runtime | `rendered-html.test.mjs` — SSR smoke test; статический exporter тестирует три маршрута без интерактивности | Оставить smoke tests и добавить unit для progress math, Playwright matrix, console/webgl/reduced-motion scenarios | Initial |
| QA-020 | P2 | SEO/export | Static export жёстко использует текущий hosted URL по умолчанию | `scripts/export-pages.mjs` задаёт fallback URL домена Sites | Для внешнего deploy требовать `SITE_URL` или документировать canonical/OG post-deploy check | Initial |

## Матрица размеров для QA-цикла

Статус всех строк — **Initial / not re-tested**. Доступные пользовательские
скриншоты подтверждают проблемы wide desktop, но не заменяют прогон заданной
матрицы.

| Viewport | Основной режим | Обязательные проверки | Initial risk |
|---|---|---|---|
| 360×800 | narrow mobile | header/menu, CTA bar, 44px targets, отсутствие horizontal scroll, story fallback, текст ≥ readable minimum | High |
| 390×844 | mobile | hero fold, menu focus/lock, comparison stacking, story scene bounds | High |
| 430×932 | large mobile | переносы заголовков, spacing, карточки материалов/портфолио, sticky exit | High |
| 768×1024 | tablet portrait | переход desktop/mobile grid, sticky story, overlap intro/scene, comparison | High |
| 1024×768 | tablet landscape | short-height header/hero, sticky clipping, text-scene collision, quick scroll | Critical |
| 1366×768 | laptop | читаемость меню/подписей, section fold, story framing, final CTA/footer | Critical |
| 1440×900 | desktop baseline | полная композиция, comparison density, story stages, no clipping | Critical |
| 1600×900 | wide desktop | max-width, пустые зоны, heading scale, scene framing | Critical |
| 1920×1080 | wide desktop | balance текста/визуала, container/gaps, scene projected bounds, contrast | Critical |

Для каждого viewport в повторном цикле:

1. Проверить cold load и повторный вход.
2. Медленно пройти все этапы, затем повторить быстрым скроллом.
3. Выполнить resize через границы 1180, 860 и 620px.
4. Проверить menu open/close, Escape, Tab order, возврат фокуса.
5. Проверить `prefers-reduced-motion`.
6. Проверить принудительное отсутствие WebGL.
7. Зафиксировать console errors/warnings и unhandled rejections.
8. Снять hero, полный цикл (white box / сантехника / финал), comparison,
   стоимость и final CTA.

## Отдельный реестр технических рисков

### Sticky и progress

- Sticky-геометрия зависит сразу от `700vh`, `100svh`, `-100svh`,
  `98svh`, `72svh`; эти величины не имеют единого источника.
- Progress использует `offsetHeight - innerHeight`, а контент шагов строится
  другой системой высот; смена stage может расходиться с видимым текстом.
- `floor(progress * length)` чувствителен к границам и быстрому скроллу.
- Нет реакции на изменение reduced-motion после mount.

### z-index и overflow

- `main { overflow:clip }`, sticky `overflow:hidden`, отрицательные offsets и
  rotated 3D transforms могут обрезать тени и геометрию.
- Слои story используют z-index 1/2/6/8/12 без зафиксированной общей карты
  stacking contexts.
- Prelude имеет z-index 300, header 80, menu 90/91, bottom bar 75; новые
  overlays легко создадут конфликт.

### Canvas lifecycle

- Cleanup удаляет базовые GL-ресурсы, но нет обработки context lost/restored.
- При shader/program failure частично созданные ресурсы не очищаются.
- Нет остановки RAF по `visibilitychange`.
- Resize выполняется в каждом кадре.

### WebGL fallback

- Canvas при `getContext() === null` остаётся без состояния fallback.
- Нет пользовательски независимого CSS/2D-визуала, гарантирующего композицию.
- Shader compile/link errors подавляются.

### Aspect ratio и wide screens

- Модель фиксирована `aspect-ratio:1.15`, а доступная сцена меняется от 68% до
  137% ширины с отрицательными offsets.
- Width в `vw` и вращение в 3D не гарантируют попадание projected bounds в
  sticky viewport.
- Нет отдельных режимов для ultrawide и short landscape.

### Responsive typography

- Fluid scale задан viewport-wide, но без container-aware ограничения.
- Служебный и смысловой текст часто ниже комфортного размера.
- Общий selector связывает размеры заголовков разных по роли секций.

### Console

- В доступном окружении browser-console не проверялся.
- WebGL ошибки сейчас не выводятся даже в development, поэтому «чистая
  консоль» не доказывает успешный renderer.
- Требуется повторный прогон без React warnings, WebGL warnings, hydration
  mismatch, 404 ассетов и unhandled promise rejection.

## Build inspection

- `package.json` содержит раздельные `build`, `build:pages`, `test`, `lint`.
- Vite сохраняет Vinext и Cloudflare plugin; структура соответствует
  Worker-compatible сборке.
- Static exporter удаляет только `dist-pages`, копирует client bundle и
  экспортирует `/`, `robots.txt`, `sitemap.xml`.
- SSR smoke test проверяет metadata, ключевой контент и наличие основных
  ассетов, но не клиентский runtime и визуальное поведение.
- В текущем QA-сеансе новый build/lint не завершён: `npm` не был доступен в
  системном PATH. Это не является подтверждением ошибки проекта; итоговые
  build/lint/test должны быть выполнены основным агентом с workspace runtime.

## Gate перед статусом Done

- Нет P1 в открытом состоянии.
- Все девять viewport имеют повторный результат Pass/Fail и скриншоты.
- White box, пол, стены, двери, сантехника, кухня, мебель/гардероб,
  подключённая техника и готовая квартира визуально различимы.
- Нет clipping, горизонтального overflow и скачка sticky при resize/quick
  scroll.
- WebGL-off и reduced-motion показывают понятный, функциональный fallback.
- Console чистая; production build, lint, TypeScript и smoke tests успешны.
