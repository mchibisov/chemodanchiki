# Чемоданчики · Библиотека вещей

**Проверка прототипа · 9 декабря 2026** — [24 из 24 сценарных прогонов прошли](data/browser_checks.csv). Варианты A и B показывают одинаковые условия. Чтобы определить, какое оформление понятнее, нужны ответы участников.

**К защите** · [Скачать расчёты С9](docs/00_course/S9_304.xlsx) · [Сравнить группы A и B](docs/07_analytics/ab_test.md) · [Проверить бюджет закупки](docs/03_product_strategy/unit_economics.md)

В пилоте берём вещи у владельцев за комиссию. Если купить проектор и чемодан за условные 38 000 ₽, при 57 арендах за первый год останется вернуть 5 093 ₽ вложений. Ниже приведены сценарии работы с владельцами.

Учебный проект команды 304 для жителей общежития РЭУ им. Г. В. Плеханова на Ботанической улице, 11. Идея — взять рядом проектор, чемодан или инструмент на несколько дней, заранее узнав цену, залог и условия возврата.

[Продуктовая книга](docs/08_final/final_report.md) · [Открыть сайт](https://chemodanchiki.vercel.app) · [Дорожная карта](docs/03_product_strategy/roadmap.md) · [Панель KPI](docs/07_analytics/kpi_dashboard.md) · [Матрица готовности](docs/08_final/requirements_matrix.md)

## Сведения о проекте

| Параметр | Значение |
|---|---|
| Продукт | «Чемоданчики · Библиотека вещей» |
| Краткое название | «Чемоданчики» |
| Дисциплина | Управление ИТ-продуктами |
| Команда | [304](#команда-304) |
| Учебная группа | 15.27Д-ИСТ03/25б |
| Семестр | Осень 2026 года |

## Проблема и решение

Жителю общежития может понадобиться проектор или другая вещь на 1–7 дней. Если её нет у знакомых, приходится искать дальше, покупать или переносить задачу. Первый сценарий «Чемоданчиков» — студенту нужен проектор к показу. Каталог заранее показывает плату и возвратный залог, а на этапе пилота координатор подтверждает наличие, комплект и время выдачи. [Проблема и аудитория](docs/01_product_discovery/product_vision.md) · [Карта пути клиента](docs/02_user_research/customer_journey_map.md)

## MVP

В каталоге можно выбрать несколько вещей и даты, увидеть скидку и полную сумму с возвратным залогом. С сайта можно перейти к учебному сценарию выдачи и возврата проектора. Исходные файлы сайта и сценария находятся в папке `mvp/`. Для запуска скачайте репозиторий и откройте каталог в браузере. Цены и наличие демонстрационные. [Каталог](mvp/catalog/index.html) · [Выдача и возврат](mvp/prototype.html).

## Что готово

| Направление | Статус |
| --- | --- |
| [Исследование и решения команды](docs/08_final/team_decisions.md) | После обратной связи сузили запуск до одного общежития. Провели три интервью и собрали [сводку](docs/02_user_research/rapid_interviews.md#сводка-для-продуктовой-книги) |
| [A/B-тест карточки](docs/07_analytics/ab_test.md) | Готовы два варианта и протокол. Результаты пока не опубликованы |
| [Пилот аренды](docs/07_analytics/product_metrics.md) | Готовы воронка, KPI и журнал. Для запуска нужно согласовать вещь и условия с владельцем |
| [Экономика](docs/03_product_strategy/unit_economics.md) | **+17 342 ₽** за первый год после условного налога в сценарии двух общежитий. Для сравнения, сценарий одной точки даёт **+4 699 ₽** |

## Основные результаты

| Тема | Материалы |
| --- | --- |
| Исследование пользователей | [Карта пути клиента](docs/02_user_research/customer_journey_map.md) · [Гайд и сводка интервью](docs/02_user_research/rapid_interviews.md) |
| Рынок и конкуренты | [Альтернативы](docs/01_product_discovery/competitor_analysis.md) · [Оценка TAM, SAM и SOM](docs/01_product_discovery/market_estimate.md) |
| Стратегия и экономика | [Дорожная карта](docs/03_product_strategy/roadmap.md) · [Экономика](docs/03_product_strategy/unit_economics.md) · [Excel на 12 месяцев](docs/00_course/S9_304.xlsx) |
| MVP и приоритеты | [Устройство MVP](mvp/README.md) · [Границы MVP](docs/04_mvp_and_backlog/mvp_scope.md) · [Бэклог](docs/04_mvp_and_backlog/product_backlog.md) · [RICE](docs/04_mvp_and_backlog/prioritization_rice.md) |
| Аналитика и проверка | [Панель KPI](docs/07_analytics/kpi_dashboard.md) · [Метрики пилота](docs/07_analytics/product_metrics.md) · [Протокол A/B](docs/07_analytics/ab_test.md) |
| AI/ML | [Концепция](docs/06_ai_product/ai_solution_concept.md) · [Учебный ноутбук](team_304_variant_4_classification.ipynb) |
| Итоги | [Продуктовая книга](docs/08_final/final_report.md) · [Решения и вклад команды](docs/08_final/team_decisions.md) · [Журнал доработок](feedback/revision_log.md) |

## Команда 304

| Участник | Роль и план работы |
| --- | --- |
| Максим Чибисов | Координатор, AI & Data. Ведёт данные и общую версию проекта |
| Даниил Титов | Product & Research. Проводит интервью и готовит пользовательские истории |
| Михаил Фролов | Delivery & Business. Отвечает за согласование с владельцами, [выдачу и возврат](docs/04_mvp_and_backlog/projector_handover_checklist.md) |

## Состав репозитория

В `docs/` собрана продуктовая документация, в `mvp/` — каталог и демо, в `data/` — формы и журналы наблюдений, в `assets/` — PDF-копии карт, в `feedback/` — журнал замечаний. Учебный ноутбук находится в корне репозитория.

## Архив семинаров

Документы и карты отражают состояние проекта на момент соответствующего семинара.

| Семинар | Документ | Карты и рабочие файлы |
| --- | --- | --- |
| С1 | [Команда и гипотеза](docs/00_course/team.md) | [Общая доска](https://unidraw.io/app/board/4afae41f0b0ec254bfc0) · [PDF](assets/project_map.pdf) |
| С2 | [Проблема и исследование](docs/01_product_discovery/product_vision.md) | [Unidraw](https://unidraw.io/app/board/63710db6393dd423c196) · [PDF](assets/research_map.pdf) |
| С3 | [Альтернативы и масштаб](docs/01_product_discovery/competitor_analysis.md) | [Unidraw](https://unidraw.io/app/board/641fc1917bc42daccb96) · [PDF](assets/alternatives_map.pdf) |
| С4 | [Ценность и MVP](docs/04_mvp_and_backlog/mvp_scope.md) | [Unidraw](https://unidraw.io/app/board/c420680a6ca479d07329) · [PDF](assets/mvp_map.pdf) |
| С5 | [Истории и RICE](docs/04_mvp_and_backlog/seminar_5.md) · [JSON](docs/04_mvp_and_backlog/seminar_5.json) | [Unidraw](https://unidraw.io/app/board/46509777c024d69b2614) · [PDF](assets/backlog_map.pdf) |
| С6 | [A/B-тест: расчёт и план](docs/00_course/s6_304.md) | [Заполненный HTML](docs/00_course/s6_304.html) |
| С8 | [AI Product Show: решения команды](docs/00_course/s8_304.md) | [Заполненный HTML](docs/00_course/s8_304.html) |
| С9 | [Метрики и экономика проекта](docs/00_course/seminar_9.md) | [Excel с формулами](docs/00_course/S9_304.xlsx) |

## Внешние материалы

[Основная доска Unidraw](https://unidraw.io/app/board/4afae41f0b0ec254bfc0) · [Шаблон преподавателя](https://gitverse.ru/amalrik/it-product-management-template) · [Опубликованный каталог](https://chemodanchiki.vercel.app). Ссылки на тематические доски и их PDF-копии собраны в архиве семинаров. Для просмотра досок нужен вход.

## Правило документирования

В материалах фиксируем цель, исходные данные, выводы и основания решений. В расчётах сохраняем формулы и допущения, в проверках — протокол и записи наблюдений. JSON С5 загружается в рабочий HTML-шаблон преподавателя. [Правила репозитория](repository_rules.md).
