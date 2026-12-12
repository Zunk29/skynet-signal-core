# SkyNet Signal frontend

Сохранённая локальная версия интерфейса React + TypeScript + Vite из рабочего
каталога `skynet-cantry`, включая индикатор записи и его тесты.

## Совместимость

Этот интерфейс использует API прежнего монолитного приложения, включая
`/api/v2/demo/accounts`, `/api/v2/demo/session` и статус микрофона.
Текущий Linux-сервер в этом репозитории использует `/api/v2/login` и отдельный
клиент записи. Для подключения интерфейса к нему нужна адаптация авторизации,
рабочего места и DTO. Публикация исходников не подключает интерфейс к серверу.

В `contracts/` сохранён контракт прежнего приложения и учебные примеры для
воспроизводимых тестов. Актуальный серверный контракт — `../contracts/openapi.yaml`.

## Сборка и проверки

Из папки `frontend` выполните

```sh
npm ci
npm run typecheck
npm test
npm run build
npx playwright install chromium
npm run e2e
```

`npm run generate:api` создаёт типы из локального снимка `contracts/openapi.yaml`.
Тесты Vitest и Playwright используют учебные ответы HTTP. `e2e:real` и
`playwright.production.config.ts` сохранены для прежнего монолитного backend
и не проверяют совместимость с текущим сервером.

`npm run dev` запускает Vite на `http://127.0.0.1:5173` и проксирует `/api`
на `http://127.0.0.1:8787`. Для работы нужен совместимый backend.
Готовая сборка находится в `dist/` и требует SPA fallback на `index.html`.
