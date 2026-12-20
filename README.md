# Andrii-IT — статичный лендинг

Новый сайт для **andrii-it.de**: чистый статичный React-лендинг без бэкенда,
без базы данных, без чат-бота и без приёма платежей. Все тексты и юридические
данные (Impressum, Datenschutz, услуги, контакты) взяты из старого
Flask-репозитория `Rozoom-KI`.

## Стек

- **React 19 + Vite** — сборка в чистый статический `dist/` (HTML/CSS/JS)
- **react-router-dom** — клиентский роутинг (`/`, `/leistungen`, `/ueber-mich`, `/kontakt`, `/impressum`, `/datenschutz`)
- **framer-motion** — плавные scroll-анимации и анимация появления hero
- **lucide-react** — иконки
- Собственные CSS-токены (без Bootstrap/Tailwind) — тема "Ink & Statute":
  тёмный фон, шрифты Fraunces (заголовки) / IBM Plex Mono (лейблы) / Inter (текст)

## Прямые ссылки на страницы

При сборке `vite.config.js` пишет отдельный HTML-файл для каждой страницы
(`dist/impressum.html`, `dist/kontakt.html` …), поэтому прямые ссылки работают
и без правила Rewrite в Render. Новую страницу нужно добавить в `src/App.jsx`
и в `src/data/pages.js`.

## Структура

```
src/
  components/   Navbar, Footer, Layout, Reveal (анимация), RegulationTicker,
                ServiceCard, ProjectCard
  data/         content.js — весь текстовый контент сайта в одном месте
  pages/        Home, Services, About, Contact, Impressum, Privacy, NotFound
```

Чтобы поменять текст, телефон, e-mail, услуги или список проектов —
достаточно отредактировать `src/data/content.js`, вёрстку трогать не нужно.

Контактная форма не использует бэкенд: при отправке она собирает `mailto:`
со всеми заполненными полями и открывает почтовый клиент пользователя.

## Локальный запуск

```bash
npm install
npm run dev       # http://localhost:5173
```

## Сборка

```bash
npm run build      # результат в ./dist
npm run preview    # проверить собранную версию локально
```

## Деплой на Render.com (бесплатно)

### Вариант A — через render.yaml (Blueprint)

1. Запушьте этот репозиторий на GitHub.
2. В Render: New -> Blueprint, укажите репозиторий — render.yaml уже
   в корне и настроит всё автоматически (Static Site, free-план,
   npm install && npm run build, публикация ./dist, rewrite всех
   путей на index.html для корректной работы роутинга).

### Вариант B — вручную

1. Render -> New -> Static Site.
2. Подключите репозиторий.
3. Build Command: npm install && npm run build
4. Publish directory: dist
5. Во вкладке Redirects/Rewrites добавьте правило:
   /* -> /index.html (тип Rewrite) — без этого при обновлении
   страницы (F5) на /leistungen и т.п. Render будет отдавать 404.
6. Plan — Free.

После первого деплоя Render сам пересобирает сайт при каждом пуше в ветку.

## Что нужно проверить перед публикацией

- [ ] Актуальность телефона/e-mail/адреса в src/data/content.js
- [ ] При желании подключить домен andrii-it.de в Render -> Settings -> Custom Domain
- [ ] Добавить новые проекты в массив projects, если появятся
