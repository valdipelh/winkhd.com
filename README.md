# 🎬 WinkHD — каталог фильмов и сериалов в HD

[![Astro](https://img.shields.io/badge/Astro-5.18-FF5D01?logo=astro&logoColor=white)](https://astro.build)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.4-38BDF8?logo=tailwindcss&logoColor=white)](https://tailwindcss.com)
[![Node.js](https://img.shields.io/badge/Node.js-%3E%3D22.23.4-339933?logo=node.js&logoColor=white)](https://nodejs.org)
[![License](https://img.shields.io/badge/License-MIT-blue.svg)](#license)
[![Site](https://img.shields.io/badge/Site-winkhd.com-0ea5e9?logo=vercel&logoColor=white)](https://winkhd.com)

> **WinkHD** — статический сайт-каталог фильмов и сериалов в HD-качестве. Никакой рекламы, никаких бэкендов: контент генерируется на этапе сборки из CSV-баз, а пользователь получает готовые статические страницы со ссылками на все популярные площадки (Wink, Кинопоиск, Okko, IVI, Netflix, Apple TV+, Amazon, START, Premier, Амедиатека и др.).

---

## ✨ Особенности

- 🚀 **100% статика** — Astro `output: static`, zero JS на клиенте для страниц
- 📊 **CSV как база данных** — `src/data/movies.csv` и `src/data/serials.csv` (5000+ записей)
- 🎯 **SEO из коробки** — `astro-seo`, sitemap, Open Graph, структурированные данные
- 🎨 **Tailwind CSS 3** + кастомная тема (`cinema-*`) + шрифт Inter
- 📱 **Адаптивная сетка** — 2→6 колонок на разных брейкпоинтах
- 🔗 **Кнопки просмотра** — быстрый переход на 9+ платформ по `kpId`/`imdbId`
- 🧭 **Роутинг** — главная, фильмы, сериалы, детальные страницы `[slug]`, 404, спецпредложение
- 🗺️ **Sitemap** — автогенерация через `@astrojs/sitemap`

---

## 🏗️ Архитектура

### Общий поток данных

```mermaid
flowchart LR
    A[CSV-базы<br/>src/data/*.csv] -->|loadMovies / loadSerials<br/>fs.readFileSync| B[CSV-парсер<br/>src/utils/csv.ts]
    B --> C[Массивы Movie / Serial]
    C --> D[Страницы .astro<br/>index / movies / serials / slug]
    D -->|Astro build| E[Статический HTML<br/>dist/]
    E --> F[CDN / сервер<br/>winkhd.com]
    G[public/logos/*.png] --> E
    H[public/robots.txt] --> E
```

### Структура проекта

```mermaid
graph TB
    Root[winkhd.com/]
    Root --> Public[public/]
    Root --> Src[src/]
    Root --> Config[config files]
    Public --> Logos[logos/ 30+]
    Public --> Favicon[favicon.ico, favicon.svg]
    Public --> Robots[robots.txt]
    Src --> Components[components/<br/>Header, Footer, MovieCard]
    Src --> Data[data/<br/>movies.csv, serials.csv]
    Src --> Layouts[layouts/<br/>BaseLayout.astro]
    Src --> Pages[pages/]
    Src --> Styles[styles/<br/>global.css]
    Src --> Utils[utils/<br/>csv.ts, platforms.ts]
    Pages --> Home[index.astro]
    Pages --> Movies[movies/<br/>index + slug]
    Pages --> Serials[serials/<br/>index + slug]
    Pages --> Special[special.astro]
    Pages --> NotFound[404.astro]
    Config --> AstroCfg[astro.config.mjs]
    Config --> Tailwind[tailwind.config.mjs]
    Config --> Ts[tsconfig.json]
    Config --> Pkg[package.json]
```

### Пайплайн сборки

```mermaid
sequenceDiagram
    participant Dev as Разработчик
    participant CLI as Astro CLI
    participant Parser as csv.ts parser
    participant Build as Astro Build
    participant Dist as dist/
    Dev->>CLI: npm run build
    CLI->>Parser: loadMovies() / loadSerials()
    Parser->>Parser: parseCsvLine() × N
    Parser-->>CLI: Movie[] / Serial[]
    CLI->>Build: рендер .astro страниц
    Build->>Dist: HTML + assets
    Dist-->>Dev: готовый сайт
```

### Схема роутинга

```mermaid
flowchart TD
    Root[/] --> Home[Главная<br/>index.astro]
    Root --> Movies[/movies/]
    Root --> Serials[/serials/]
    Root --> Special[/special/]
    Root --> NotFound[/404/]
    Movies --> MovieList[/movies/index.astro<br/>список]
    Movies --> MovieSlug[/movies/[slug].astro<br/>детальная]
    Serials --> SerialList[/serials/index.astro<br/>список]
    Serials --> SerialSlug[/serials/[slug].astro<br/>детальная]
```

### Карта платформ (urlTemplate)

```mermaid
graph LR
    Card[MovieCard] -->|kpId| Wink[Wink]
    Card -->|kpId| KP[Кинопоиск HD]
    Card -->|kpId| Okko[Okko]
    Card -->|kpId| IVI[IVI]
    Card -->|imdbId| Netflix[Netflix]
    Card -->|imdbId| Apple[Apple TV+]
    Card -->|imdbId| Amazon[Amazon Prime]
    Card -->|kpId| START[START]
    Card -->|kpId| Premier[Premier]
    Card -->|kpId| Ame[Амедиатека]
```

---

## 📦 Стек технологий

| Слой | Технология | Версия |
|---|---|---|
| Фреймворк | Astro | `^5.18.2` |
| Стили | Tailwind CSS | `^3.4.19` |
| Адаптер | `@astrojs/tailwind` | `^5.1.5` |
| SEO | `astro-seo` | `^1.2.0` |
| Sitemap | `@astrojs/sitemap` | `^3.7.4` |
| Шрифт | `@fontsource/inter` | `^5.3.0` |
| PostCSS | `autoprefixer`, `postcss` | `^10.6.2` / `^8.5.32` |
| Node.js | engines | `>=22.23.4` |

---

## 🚀 Быстрый старт

### Требования

- Node.js `>=22.23.4`
- npm / pnpm / yarn

### Установка и запуск

```sh
# 1. Клонирование
git clone https://github.com/your-org/winkhd.com.git
cd winkhd.com

# 2. Установка зависимостей
npm install

# 3. Запуск dev-сервера (http://localhost:4321)
npm run dev
```

### Команды

| Команда | Действие |
|---|---|
| `npm install` | Установка зависимостей |
| `npm run dev` | Dev-сервер на `localhost:4321` |
| `npm run build` | Сборка в `./dist/` |
| `npm run preview` | Локальный просмотр собранной версии |
| `npm run astro ...` | CLI Astro (`astro add`, `astro check`) |

### Dev-сервер в фоне

```sh
astro dev --background
astro dev status
astro dev logs
astro dev stop
```

---

## 🗄️ Формат данных (CSV)

### `src/data/movies.csv` / `serials.csv`

| Поле | Описание |
|---|---|
| `id` | Уникальный идентификатор |
| `url` | Ссылка на источник (из неё парсится slug и год) |
| `ruTitle` | Русское название |
| `originTitle` | Оригинальное название |
| `kpId` | ID на Кинопоиске |
| `kpRating` | Рейтинг Кинопоиска |
| `imdbId` | ID на IMDb (формат `tt...`) |
| `imdbRating` | Рейтинг IMDb |
| `poster` | URL постера |
| `backdrop` | URL бэкдропа |
| `overview` | Описание |
| `year` | Год выпуска (извлекается из URL) |

Парсер: `src/utils/csv.ts` → `parseCsvLine()` (поддерживает кавычки и запятые внутри полей).

---

## 🎨 Дизайн-система

- **Тема** — кастомные цвета `cinema-900 … cinema-950`, `cinema-accent`, `cinema-gold`
- **Шрифт** — Inter (через `@fontsource/inter`)
- **Сетка карточек** — `grid-cols-2 sm:3 md:4 lg:6`
- **Компоненты** — `Header.astro`, `Footer.astro`, `MovieCard.astro`, `BaseLayout.astro`
- **Глобальные стили** — `src/styles/global.css`

---

## 🔍 SEO

```mermaid
flowchart LR
    Pages[.astro страницы] --> Meta[meta tags<br/>title, description, OG]
    Pages --> Schema[JSON-LD<br/>Schema.org]
    Build[astro build] --> Sitemap[sitemap-index.xml<br/>sitemap-0.xml]
    Build --> Robots[robots.txt]
    Meta --> Google[Google / Yandex]
    Sitemap --> Google
    Robots --> Google
```

- `astro-seo` для мета-тегов
- `@astrojs/sitemap` — автогенерация `sitemap-index.xml` + `sitemap-0.xml`
- `public/robots.txt` — правила обхода
- `compressHTML: true`, `inlineStylesheets: 'always'` — оптимизация веса страниц

---

## 📁 Полная структура

```
winkhd.com/
├── public/
│   ├── favicon.ico / favicon.svg
│   ├── logos/            # 30+ логотипов платформ
│   └── robots.txt
├── src/
│   ├── components/       # Header, Footer, MovieCard
│   ├── data/             # movies.csv, serials.csv
│   ├── layouts/          # BaseLayout.astro
│   ├── pages/
│   │   ├── index.astro
│   │   ├── 404.astro
│   │   ├── special.astro
│   │   ├── movies/       # index + [slug]
│   │   └── serials/      # index + [slug]
│   ├── styles/           # global.css
│   └── utils/            # csv.ts, platforms.ts
├── astro.config.mjs
├── tailwind.config.mjs
├── tsconfig.json
├── package.json
└── .gitignore
```

---

## 🛡️ Безопасность и `.gitignore`

В `.gitignore` исключены:
- 🔐 Секреты: `.env*`, `*.key`, `*.pem`, `*.p12`, `secrets/`
- 🖥️ Серверная инфа: `deploy/`, `server.*`, `hosts`, `inventory/`, `.vault/`
- 🗑️ Сборка/зависимости: `dist/`, `.astro/`, `node_modules/`
- 📝 Логи и бэкапы: `*.log`, `*.bak`, `*.orig`, `*.swp`
- 💻 OS/IDE: `.DS_Store`, `.idea/`, `.vscode/`

Важные исходники (логика, компоненты, данные каталога) — **коммитятся**.

---

## 🤝 Вклад

1. Fork → branch → PR
2. Запустите `npm run build` — убедитесь, что сборка проходит
3. Проверьте, что новые файлы не содержат секретов / IP / серверных данных

---

## 📄 License

MIT — свободное использование, модификация и распространение.

---

<div align="center">

**Сделано с ❤️ на Astro + Tailwind**

[⬆ Наверх](#-winkhd--каталог-фильмов-и-сериалов-в-hd)

</div>
