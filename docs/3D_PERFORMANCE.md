# TRINOVA — бюджет производительности 3D и WebGL

Статус: обязательные ограничения для реализации и QA.  
Область: `HeroAtmosphere`, будущая процедурная сцена `RepairStory`, мобильный fallback и жизненный цикл canvas.

## 1. Текущий технический аудит

### `HeroAtmosphere.tsx`

Положительные решения:

- используется один fullscreen triangle pair без текстур;
- `antialias: false`;
- `powerPreference: "low-power"`;
- DPR уже ограничен до `1.4` на desktop и `1` на compact;
- для `prefers-reduced-motion` и compact выполняется только один кадр;
- ресурсы WebGL удаляются при unmount.

Проблемы:

1. На desktop shader рендерится непрерывно, даже когда hero давно ушёл за пределы экрана.
2. `resize()` вызывается в каждом кадре и каждый раз читает `canvas.clientWidth/clientHeight`.
3. Слушатель `pointermove` остаётся активным на всей странице и на режимах, где следующий кадр не будет отрисован.
4. `compact` и `reducedMotion` вычисляются только при mount; изменение ширины, ориентации или системной настройки не обновляет режим.
5. Нет обработки `visibilitychange`, `webglcontextlost/webglcontextrestored` и проверки попадания canvas в viewport.
6. Ошибки компиляции и линковки shader не логируются в диагностическом режиме.
7. Анимируемые `time`, `grain` и `sweep` дают малозаметный эффект, но удерживают постоянный render loop.

Решение: `HeroAtmosphere` должен стать invalidate-based. Перерисовка нужна при первом показе, resize и изменении pointer с коротким затуханием; после ухода hero за viewport loop полностью останавливается. Сам фон может оставаться raw WebGL или быть заменён эквивалентным CSS/Canvas 2D, если визуально не ухудшится.

### `RepairStory.tsx` и CSS-псевдо-3D

Текущая сцена почти не нагружает GPU, но создаёт другую стоимость:

- большое число DOM-слоёв с `preserve-3d`, blur, gradients и transitions;
- `filter: blur()` на входящих объектах;
- sticky-секция высотой `700vh`;
- запись CSS custom property на каждый scroll frame;
- React `setState` на границах этапов;
- несколько плоскостей с `overflow`, box-shadow и полупрозрачностью.

Производительность не оправдывает результат: низкая вычислительная сложность достигается ценой низкой пространственной достоверности. Нельзя сохранять текущую DOM-сцену только потому, что она «лёгкая».

## 2. Целевая стратегия

### Рендереры

- Одновременно активен максимум один непрерывно обновляющийся WebGL canvas.
- Hero shader останавливается до того, как story canvas начинает активную работу.
- Story canvas создаётся лениво за `600–900px` до входа sticky-блока.
- Three.js core загружается отдельным динамическим chunk.
- Никаких внешних GLTF, HDRI, video textures или runtime-загрузок моделей.

### Render-on-demand

Story canvas не должен крутиться постоянно:

1. scroll/resize меняет `targetProgress`;
2. RAF запускается только если он не запущен;
3. камера и каналы догоняют target с ограниченным damping;
4. цикл останавливается, когда ошибка прогресса меньше `0.001` и нет активной transition;
5. при `document.hidden`, выходе секции за root margin или потере контекста кадры не строятся.

Исключение — короткие световые реакции длительностью не более `0.8s`, которые также должны остановиться.

## 3. Бюджеты

| Метрика | Desktop 1366–1920 | Tablet 768–1180 | Mobile WebGL, если включён |
|---|---:|---:|---:|
| Треугольники в финальном состоянии | ≤ 35 000 | ≤ 22 000 | ≤ 12 000 |
| Draw calls | ≤ 80 | ≤ 55 | ≤ 35 |
| Материалы | ≤ 14 | ≤ 11 | ≤ 8 |
| Динамические источники света | ≤ 3 | ≤ 2 | ≤ 1 |
| Shadow-casting lights | 1 | 1 | 0 |
| Shadow map | 1024² | 768² или 512² | отключена |
| DPR cap | 1.5 | 1.25 | 1.0 |
| GPU memory сцены | ≤ 48 MB | ≤ 32 MB | ≤ 20 MB |
| Дополнительный JS chunk, gzip | цель ≤ 180 KB | тот же lazy chunk | не загружать при fallback |
| Размер fallback poster WebP/AVIF | ≤ 180 KB | ≤ 150 KB | ≤ 120 KB |

Целевые frame budgets во время активного scroll:

- desktop: median ≤ `12ms`, p95 ≤ `18ms`;
- tablet: median ≤ `18ms`, p95 ≤ `28ms`;
- mobile WebGL: median ≤ `24ms`, p95 ≤ `34ms`;
- long task на main thread: ни одного > `100ms` из-за инициализации сцены.

## 4. Геометрия и draw calls

- Статические стены и плита объединяются по материалу.
- Повторяющиеся кухонные корпуса, секции шкафа и ручки используют instancing либо merged geometry.
- Мелкие детали, которые не меняют силуэт на текущей дистанции, не моделируются.
- Криволинейные элементы сантехники имеют LOD:
  - desktop: 16–20 radial segments;
  - tablet: 12–16;
  - mobile: 8–12.
- На каждом этапе скрытые группы не только получают opacity `0`, но и исключаются из рендера через `visible = false`, когда канал достиг нуля.
- Прозрачность используется только для душевого стекла и временной cutaway-перегородки; порядок прозрачных объектов фиксирован.
- Никаких real-time boolean/CSG операций в render loop. Проёмы строятся один раз при инициализации.

## 5. Материалы и текстуры

Приоритет — параметрические материалы и vertex colors.

- Базовые поверхности используют цвет, roughness и очень лёгкую процедурную вариацию.
- Если текстура дерева необходима, используется один atlas максимум `1024×1024` с современным форматом и mipmaps.
- Нельзя использовать отдельную 2K/4K-текстуру на каждый материал.
- Не использовать transmission, clearcoat, SSR, SSAO и postprocessing stack в production-версии.
- Контактная глубина создаётся мягкими тенями и, при необходимости, одним недорогим baked shadow plane.
- Tone mapping и output color space настраиваются один раз.

## 6. Renderer и camera

Рекомендуемые параметры:

```ts
const renderer = new WebGLRenderer({
  antialias: qualityTier === "high",
  alpha: true,
  powerPreference: "high-performance",
  preserveDrawingBuffer: false,
});

renderer.setPixelRatio(
  Math.min(window.devicePixelRatio || 1, dprCapForTier),
);
renderer.shadowMap.enabled = qualityTier !== "mobile";
```

`powerPreference: "high-performance"` допустим только для story canvas и только при фактическом запуске 3D. Hero shader сохраняет `low-power`.

Camera:

- near/far фиксируются `0.05/60`, если bounds подтверждают диапазон;
- не менять FOV каждый кадр;
- при resize пересчитывать aspect и projection matrix один раз;
- framing выполняется после создания/изменения геометрии, а не в loop;
- world matrices обновляются только для анимируемых групп.

## 7. Resize, scroll и lifecycle

### Resize

- Использовать `ResizeObserver` canvas-контейнера.
- Пересчитывать render size только если CSS-размер действительно изменился.
- Resize объединять в один RAF.
- При изменении breakpoint не масштабировать модель вручную; переключать quality tier и пересчитывать camera framing.

### Scroll

- Один passive listener или один централизованный orchestrator для всей страницы.
- Не создавать отдельные конкурирующие RAF-loop для progress, камеры и текста.
- Не читать layout (`getBoundingClientRect`) после записи style в том же кадре.
- Bounds секции обновляются при resize, смене ориентации и после загрузки шрифтов, а не вычисляются многократно внутри одного кадра.

### Cleanup

При unmount:

- остановить RAF;
- отключить `ResizeObserver`, `IntersectionObserver`, media-query listeners и window listeners;
- удалить geometry, materials, textures, render targets;
- вызвать `renderer.dispose()` и `renderer.forceContextLoss()` только при окончательном уничтожении;
- обнулить ссылки на canvas и сцену.

### Context loss

- `webglcontextlost`: `preventDefault`, остановить loop, показать fallback poster.
- `webglcontextrestored`: один раз пересоздать renderer и ресурсы.
- Если восстановление не удалось, не повторять бесконечно.

## 8. Адаптивное качество

Quality tier выбирается при старте и может быть понижен, но не должен постоянно переключаться:

### High

- desktop, WebGL2, device memory/CPU без явных ограничений;
- 1024 shadow map;
- все крупные модели и 1–2 небольшие декоративные детали.

### Medium

- tablet, WebGL1/2;
- 512–768 shadow map;
- меньше сегментов сантехники;
- без мелких ручек, кабелей и вторичных теней.

### Fallback

Активируется если:

- нет WebGL;
- `prefers-reduced-motion: reduce` на мобильном;
- ширина менее `768px`, пока отдельный mobile WebGL не прошёл QA;
- контекст потерян и не восстановлен;
- инициализация превысила разумный предел либо выбросила ошибку.

Fallback не является пустым чёрным полем. Он содержит оптимизированный постер общей сцены и все девять текстовых этапов.

## 9. Hero performance contract

Для `HeroAtmosphere`:

- fullscreen shader остаётся максимум в `mediump`;
- DPR desktop ≤ `1.25–1.4`;
- `ResizeObserver` вместо resize в каждом render;
- pointer throttled через RAF;
- pointer listener активен только пока hero пересекает viewport;
- на desktop после `300–500ms` без pointer/resize/time-transition loop останавливается;
- при уходе hero из viewport canvas больше не рисует;
- при compact/reduced mode не добавлять pointer listener;
- зерно лучше оставить CSS-слоем или статичным shader noise, чтобы не держать loop ради одного эффекта.

## 10. Измерение и QA

Проверять минимум:

- Chrome Performance: `1366×768`, `1920×1080`, `390×844`;
- Chrome Performance Monitor: FPS, JS heap, DOM nodes, GPU memory при наличии;
- Lighthouse mobile после cold load;
- Network: отсутствие запросов моделей/HDRI;
- повторный вход в блок, быстрый скролл вперёд/назад, resize во время sticky;
- background tab на 15 секунд: количество кадров должно быть равно нулю;
- уход story за viewport: render loop должен остановиться;
- WebGL disabled: видны fallback и тексты;
- context loss через devtools extension/тестовый вызов: нет зависшей пустой области.

Результаты производительности должны фиксироваться как диапазоны с устройством, viewport и режимом качества, а не одной усреднённой цифрой.

