# Команда проекта TRINOVA

Документ фиксирует постоянные роли проекта, границы ответственности и порядок передачи решений. Product Lead сводит результаты всех ролей и не допускает несовместимых изменений.

| Роль | Ответственность | Текущая задача | Статус | Зависимости |
|---|---|---|---|---|
| Product Lead / Project Manager | Бизнес-цель, приоритеты, зависимости, единый результат | Аудит, план, согласование спецификаций, приёмка | Завершено | Все роли |
| Art Director / Senior Product Designer | Композиция, сетка, типографика, визуальная иерархия | `DESIGN_AUDIT.md`, `DESIGN_SYSTEM.md` | Завершено | Product Lead |
| 3D Director / Scene Specialist | Камера, геометрия, материалы, читаемость этапов | `3D_SCENE_SPEC.md`, `3D_PERFORMANCE.md` | Завершено | Design System |
| Motion Designer / Scroll Specialist | Драматургия, scroll progress, переходы, fallback | `MOTION_SPEC.md` | Завершено | 3D Scene Spec |
| Senior Frontend Engineer | Компоненты, sticky, responsive, Canvas, fallback | Реализация согласованных спецификаций | Завершено | Design System, 3D/Motion |
| Content Designer / Conversion Specialist | Понятные формулировки и связь с ремонтом | Редактура этапов и CTA | Завершено | Product Lead |
| QA Engineer | Визуальные размеры, motion, fallback, консоль, повторная проверка | `QA_REPORT.md`, два цикла QA | Завершено | Реализация |

## Правила взаимодействия

1. Дизайн-система определяет сетку, масштаб текста, контраст и композиционный баланс.
2. Спецификация сцены определяет камеру, геометрию и состояния ремонта внутри выделенной визуальной области.
3. 3D Director не меняет общую сетку сайта без решения Product Lead.
4. Art Director не задаёт техническую геометрию сцены без согласования с 3D Director.
5. Frontend Engineer реализует только согласованные решения и фиксирует отклонения в `DECISIONS.md`.
6. QA проходит минимум два цикла: первичная проверка и повторная проверка после исправлений.
7. Изменения результата фиксируются в корневом `CHANGELOG.md`.

## Артефакты передачи

- Art Director → `DESIGN_AUDIT.md`, `DESIGN_SYSTEM.md`
- 3D + Motion → `3D_SCENE_SPEC.md`, `3D_PERFORMANCE.md`, `MOTION_SPEC.md`
- Frontend → production-код и запись об отклонениях
- QA → `QA_REPORT.md`
- Product Lead → `PROJECT_PLAN.md`, `DECISIONS.md`, итоговая приёмка
