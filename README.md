# Freight Auctions Workbench

SPA для работы с грузовыми аукционами по OpenAPI-схеме `openapi/openapi.auctions.v0.json`.

В проекте реализованы список аукционов, детальная карточка, история ставок и установка своей ставки. Backend не требуется: API замокан через MSW, состояние хранится in-memory и обновляется после mutation.

## Стек

- React + TypeScript + Vite
- TanStack Router
- TanStack Query
- React Hook Form + Zod
- MobX для page models и точечного UI-state
- MSW для mock API
- Feature-Sliced Design
- Ant Design
- Vitest

## Запуск

Требования: Node.js 20+ и npm.

```bash
npm install
npm run dev
```

После запуска Vite покажет локальный адрес. Обычно это:

```text
http://localhost:5173
```

## Команды

| Команда | Описание |
| --- | --- |
| `npm run dev` | dev-сервер |
| `npm run build` | TypeScript-проверка и production-сборка |
| `npm run preview` | просмотр production-сборки |
| `npm test` | unit-тесты |
| `npm run test:watch` | unit-тесты в watch-режиме |
| `npm run lint` | ESLint |
| `npm run generate:api` | генерация типов из OpenAPI |

## Маршруты

| URL | Назначение |
| --- | --- |
| `/` | список аукционов, фильтры и пагинация |
| `/auctions/:auctionId` | детальная страница аукциона |
| `/auctions/:auctionId/bets` | история ставок и форма ставки |

Примеры id из моков: `a1`, `a2`, `a3`, `a7`.

## Что реализовано

### Список аукционов

- загрузка через TanStack Query
- пагинация
- skeleton, empty и error states
- prefetch detail-данных по hover/intent
- фильтры с синхронизацией в URL search params
- Zod-валидация search params с безопасными fallback-значениями
- адаптивная верстка под desktop/mobile

Фильтры: `cargo_num`, `status`, `statuses`, `auc_type`, `load_city`, `unload_city`, дата погрузки от/до, `is_available`, `is_bidder`, цена от/до.

Карточка показывает номер заявки, тип и статус аукциона, торговый статус пользователя, маршрут, даты, груз, вес/объем, тип кузова, текущую цену, цену за км, шаг ставки, наличие своей ставки и primary action.

Шаг ставки в карточке списка берется через `GET /auctions/{auctionUuid}`. Так карточка выполняет требование ТЗ, но контракт `POST /auctions/list` не расширяется полями, которых нет в OpenAPI.

### Детальная страница

Детальная страница использует `GET /auctions/{auctionUuid}` и показывает:

- основные данные аукциона
- организатора
- контакты, если они не скрыты
- маршрут со всеми точками
- груз и требования к ТС
- условия оплаты
- параметры торгов
- текущую цену, доступную цену, min/max/step
- состояние своей ставки
- ограничения из DTO: `can_set_bet`, `hide_bets_history`, `hide_points_address_and_contacts`, `no_view_cargo_price`

### Ставки

Страница ставок использует `GET /auctions/{auctionUuid}/bets` и показывает:

- список ставок
- количество участников
- цену с НДС и без НДС
- перевозчика
- место в рейтинге
- признак победителя
- отмененные ставки и причину отмены
- empty state
- состояние скрытой истории ставок

### Установка ставки

Форма ставки реализована через React Hook Form + Zod:

- доступность зависит от `trading.can_set_bet`
- цена обязательна и должна быть больше 0
- учитываются `min`, `max`, `step`
- показываются текущая, доступная цена и шаг ставки
- mutation вызывает `POST /auctions/{auctionUuid}/bets`
- после успеха инвалидируются list/detail/bets query
- MSW-store обновляет текущую цену, статус пользователя и список ставок
- есть success/error toast
- обрабатывается `422 validation error`

## Архитектура

Проект разложен по Feature-Sliced Design:

```text
src/
  app/       роутинг, провайдеры, тема
  pages/     страницы и page models
  widgets/   крупные UI-блоки
  features/  пользовательские сценарии
  entities/  auction, bet, DTO, labels, api keys
  shared/    api, ui, lib, transports
  msw/       handlers и worker
```

Данные загружаются через `AuctionsApi` на `fetch`. Page models используют MobX и небольшие обертки над TanStack Query/Mutation, чтобы держать состояние страницы отдельно от UI-компонентов.

## Проверка

Проверял вручную в браузере:

- загрузку списка и skeleton
- фильтры и отражение параметров в URL
- пагинацию и смену `per_page`
- empty state при узких фильтрах
- переходы из списка в detail и ставки
- prefetch detail-страницы по hover
- отображение detail-секций
- скрытие контактов/адресов и истории ставок
- успешную ставку
- ошибку валидации `422`
- обновление цены, статуса и истории ставок после mutation

Автотестами покрыта чистая логика:

- parsing search params
- request builder `toAuctionListRequest`
- validation schema ставки
- маппер primary action карточки

## Ограничения

- Нет реального backend: только MSW.
- Состояние моков хранится in-memory и сбрасывается после reload страницы.
- Нет авторизации и ролей.
- Нет e2e-тестов.
- `npm run build` проходит успешно, но Vite предупреждает о крупных chunks из-за Ant Design и текущего code splitting.
