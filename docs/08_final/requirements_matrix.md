# Матрица готовности продуктовой книги

Матрица показывает готовность материалов к защите. **Есть** — материал можно открыть и проверить. **Частично** — часть сведений предстоит добавить. **Нет** — требуемый результат пока отсутствует. По каждому пункту указано, где посмотреть материал или что требуется для завершения.

## Пользователи, рынок и решение

| Критерий | На этапе С1–С5 | Сейчас | Материал и комментарий |
|---|---|---|---|
| Пользователь, сегмент, проблема и JTBD | Есть | Есть | [docs/01_product_discovery/product_vision.md](../01_product_discovery/product_vision.md) и [docs/02_user_research/customer_journey_map.md](../02_user_research/customer_journey_map.md). Выборка ограничена жителями одного общежития с недавней разовой задачей |
| Исследования и подтверждения проблемы | Частично | Частично | Команда сообщила, что провела интервью. [С2](../01_product_discovery/product_vision.md) описывает отбор и вопросы. Для сверки выводов по этому пункту нужна обезличенная сводка интервью. Отзыв преподавателя касается сегмента |
| Рынок: TAM, SAM, SOM | Частично | Есть | [docs/01_product_discovery/competitor_analysis.md](../01_product_discovery/competitor_analysis.md) → [docs/01_product_discovery/market_estimate.md](../01_product_discovery/market_estimate.md). Раньше — формулы и пример SOM, теперь — численная сценарная оценка трёх уровней |
| Единицы, период, источники, допущения, способ расчёта | Частично | Есть | [docs/01_product_discovery/market_estimate.md](../01_product_discovery/market_estimate.md). Уникальные люди за 12 месяцев, две внешние базы с годами, отдельные допущения о спросе и предел выдач |
| Конкуренты, альтернативы и причины выбора | Есть | Есть | [docs/01_product_discovery/competitor_analysis.md](../01_product_discovery/competitor_analysis.md), [assets/alternatives_map.pdf](../../assets/alternatives_map.pdf). Четыре альтернативы, сравнение затрат, усилий и доверия. Причины предпочтения локальной аренды пока гипотетические |
| Ценностное предложение для сегмента | Есть | Есть | [docs/04_mvp_and_backlog/mvp_scope.md](../04_mvp_and_backlog/mvp_scope.md). Исправный проектор рядом к сроку, заранее известны плата и залог |
| CJM: этапы, действия, контакты, трудности, возможности | Частично | Есть | [docs/01_product_discovery/product_vision.md](../01_product_discovery/product_vision.md) → [docs/02_user_research/customer_journey_map.md](../02_user_research/customer_journey_map.md). Сведены все пять элементов для шести этапов. Карта гипотетическая |
| Решение, сценарий и границы продукта | Есть | Есть | [docs/04_mvp_and_backlog/mvp_scope.md](../04_mvp_and_backlog/mvp_scope.md), [mvp/prototype.html](../../mvp/prototype.html). Сценарий от выбора до возврата, один проектор и ручное подтверждение |

## MVP, проверка гипотез и экономика

Для A/B готовы оба варианта и способ измерения. Распределение участников и результаты пока не опубликованы.

| Критерий | На этапе С1–С5 | Сейчас | Материал и комментарий |
|---|---|---|---|
| A/B: гипотеза и различие вариантов | Нет | Есть | [docs/07_analytics/ab_test.md](../07_analytics/ab_test.md), [mvp/variant_a.html](../../mvp/variant_a.html), [mvp/variant_b.html](../../mvp/variant_b.html). Один и тот же набор условий показан абзацем или по полям |
| A/B: фактическое распределение участников | Нет | Нет | [data/ab_observations.csv](../../data/ab_observations.csv). Только заголовок журнала. В протоколе описано плановое распределение, подтверждённых назначений нет |
| A/B: заранее выбранная метрика | Нет | Есть | [docs/07_analytics/ab_test.md](../07_analytics/ab_test.md). Метрика и правила пропусков сформулированы для будущего запуска. Протокол следует зафиксировать до показа |
| A/B: фактические данные и результат | Нет | Нет | [data/ab_observations.csv](../../data/ab_observations.csv), [docs/07_analytics/ab_test.md](../07_analytics/ab_test.md). Числители, знаменатели и разница не определены |
| A/B: вывод и ограничения | Нет | Частично | [docs/07_analytics/ab_test.md](../07_analytics/ab_test.md). Есть ограничения и правила интерпретации. Сделать вывод о сравнении A и B пока невозможно |
| Полный бэклог выбранного MVP, User Stories, собственная RICE | Есть | Есть | [docs/04_mvp_and_backlog/seminar_5.md](../04_mvp_and_backlog/seminar_5.md), [docs/04_mvp_and_backlog/seminar_5.json](../04_mvp_and_backlog/seminar_5.json), [docs/04_mvp_and_backlog/product_backlog.md](../04_mvp_and_backlog/product_backlog.md). Восемь пакетов, три истории улучшений, пересмотр RICE, критерии готовности |
| Текущий прототип: ссылка, сценарий, статус | Нет | Есть | [mvp/catalog/index.html](../../mvp/catalog/index.html) — каталог из шести вещей, выбор дат, скидка и расчёт залога. [mvp/prototype.html](../../mvp/prototype.html) — демонстрация выдачи и возврата проектора. Для реальной аренды нужны подтверждённое наличие и согласие владельца |
| AI: роль, данные, качество, последствия ошибок, статус | Частично | Есть | [team_304_variant_4_classification.ipynb](../../team_304_variant_4_classification.ipynb) → [docs/06_ai_product/ai_solution_concept.md](../06_ai_product/ai_solution_concept.md). Описаны ручная база, кандидат на автоматизацию, TP/FP/FN и оценка. Статус продукта — концепция, измеренного качества на арендах нет |
| Метрики: воронка | Частично | Есть | [docs/04_mvp_and_backlog/mvp_scope.md](../04_mvp_and_backlog/mvp_scope.md) → [docs/07_analytics/product_metrics.md](../07_analytics/product_metrics.md), [data/pilot_log.csv](../../data/pilot_log.csv). Указаны события, знаменатели и причины потерь для Q → N → C → H → U → S. Фактических конверсий нет |
| Полная экономическая модель и P&L | Частично | Есть | [docs/01_product_discovery/competitor_analysis.md](../01_product_discovery/competitor_analysis.md) → [docs/03_product_strategy/unit_economics.md](../03_product_strategy/unit_economics.md), [docs/03_product_strategy/economics.xlsx](../03_product_strategy/economics.xlsx). Исходно — комиссия и мощность. Теперь — оборот, выплаты владельцам, расходы, привлечение, результат первого года, безубыточность и чувствительность. Модель сценарная |
| Командные решения и выводы | Есть | Есть | [feedback/revision_log.md](../../feedback/revision_log.md), [docs/08_final/team_decisions.md](team_decisions.md). Сужение сегмента и пересмотр очередности связаны с источниками |
| Вклад каждого участника | Частично | Частично | [docs/00_course/team.md](../00_course/team.md), [docs/08_final/team_decisions.md](team_decisions.md). Приведены коммиты для двух аккаунтов и плановые роли всех трёх. Для Михаила не найден индивидуально атрибутированный результат |

## Ориентир по структуре курса

В [продуктовой книге](final_report.md) собраны рынок, путь клиента, MVP, аналитика, экономика и AI. В архиве семинаров рядом с каждой доской есть PDF-копия. [Шаблон преподавателя](https://gitverse.ru/amalrik/it-product-management-template).
