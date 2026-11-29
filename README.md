# leonid-tots-portfolio

Личное портфолио Леонида Тоца — C++-разработчик.

**Live:** https://leonidtots.dev

---

## Стек

- **Next.js 16** (App Router, TypeScript strict)
- **React 19**
- **Tailwind CSS v4** (CSS-first конфигурация)
- Шрифт **Geist** (Vercel)

Без UI-библиотек. Без библиотек анимаций. Всё написано с нуля.

---

## Возможности

**UX / Интерактив**
- Кастомный CSS-курсор — SVG-стрелка в стиле Apple, отдельные версии для светлой и тёмной темы, без JS-лагов
- Эффект свечения карточек — радиальный градиент следует за курсором в тёмной теме (CSS custom properties через `onMouseMove`)
- Диагональный shimmer-блик при наведении на карточку (CSS-анимация через `::after`)
- Анимации секций при скролле через `IntersectionObserver`
- Плавный snap-скролл терминала на `/lab` (`scroll-snap-type: y mandatory` + `scroll-smooth`)
- Интерактивная страница 404 — терминал с историей команд, glitch-анимация на «404», оверлей со сканлайнами
- Скрытая страница сопроводительного письма на `/cover-letter` — EN/RU, без ссылок с основного сайта; URL передаётся работодателям напрямую

**Интернационализация**
- Переключатель языка EN / RU (React Context, без роутинга, без лишнего бандла)
- Кнопка CV с учётом языка — открывает PDF-резюме на нужном языке из `public/cv/` (исходники в `docs/cv/`)
- Язык хранится в `localStorage` и читается через `useSyncExternalStore` — без ошибок гидратации; атрибут `lang` у `<html>` обновляется при переключении

**Секция «Портфолио»**
- Вкладки «Проекты / Олимпиады / Опыт работы» по ARIA-паттерну tabs: `role="tablist"`, `aria-selected`, roving `tabIndex`, переключение стрелками ←/→, Home/End
- Данные (проекты, олимпиады, опыт, навыки) отделены от компонентов — `src/data/`, тексты на двух языках — в `translations.ts`
- Стаж работы с AI-инструментами форматируется по правилам языка через `Intl.PluralRules` («1,5 года» / «1.5 yrs»)
- Сертификаты олимпиад хранятся в `public/certificates/`
- Модальное окно с превью: анимации — MP4 вместо GIF (в 3–17 раз легче), постер первого кадра показывается сразу
- Постеры и картинки подгружаются в кэш в простое страницы (`requestIdleCallback`), поэтому модалка открывается без ожидания
- Поле `media.position` у изображений для кастомного `object-position` (например, выравнивание влево для широких скриншотов)
- Блокировка скролла body при открытой модалке — техника `position: fixed` для совместимости с iOS Safari
- Ссылки у каждого проекта: GitHub, живой сайт, упоминания в прессе
- Доступность с клавиатуры (Escape — закрыть, Enter/Space — открыть), фокус переносится в модалку и возвращается на карточку после закрытия
- Мобильная вёрстка: заголовок и бейдж располагаются над кнопками на узких экранах

**Тема**
- Светлая / тёмная с сохранением в `localStorage` и нулевым миганием при загрузке
- Inline-скрипт в `<head>` применяет сохранённый класс до первой отрисовки
- `suppressHydrationWarning` на `<html>` предотвращает несовпадение при гидратации React

**Контакты**
- Карточки со ссылками: Email, Telegram, GitHub

**SEO / Мета**
- Заголовок и описание в первую очередь на русском (`lang="ru"`)
- OG-изображение и фавиконка — статические файлы в `public/`
- Структурированные данные JSON-LD (схема Person)
- Canonical URL, robots meta, Open Graph, Twitter card
- `public/sitemap.xml` и `robots.txt` — индексируется только главная страница; `/lab` — noindex, `/cover-letter` закрыта в robots
- Lighthouse (mobile): **93 / 100 / 100 / 100** (Performance / Accessibility / Best Practices / SEO)

**Доступность**
- Ссылка «перейти к содержимому» (skip-to-content)
- `aria-label` на всех кнопках-иконках
- `aria-modal` / `role="dialog"` / `aria-labelledby` на модалке проектов
- Вкладки портфолио управляются с клавиатуры
- Контраст цветов ≥ 4.5:1 в обеих темах

---

## Структура проекта

```
src/
├── app/
│   ├── (portfolio)/            # Страницы с Navbar (route group)
│   │   ├── layout.tsx          # Navbar + обёртка main-content
│   │   ├── page.tsx            # Hero, About, Skills, Portfolio, Contact, Footer
│   │   └── cover-letter/
│   │       └── page.tsx        # Скрытая страница сопроводительного письма (EN/RU)
│   ├── lab/
│   │   └── page.tsx            # /lab — терминальный экспириенс (noindex)
│   ├── not-found.tsx           # Интерактивная терминальная страница 404
│   ├── layout.tsx              # Корневой layout: шрифты, скрипт темы, SEO, провайдеры
│   └── globals.css             # Tailwind, keyframes, курсор, glow, shimmer
├── components/
│   ├── Navbar.tsx              # Фиксированная навигация с активной секцией через IntersectionObserver
│   ├── AnimateOnScroll.tsx     # Переиспользуемая обёртка fadeUp
│   ├── MiddleClickScroll.tsx   # Автопрокрутка средней кнопкой мыши с кастомными курсорами
│   ├── sections/
│   │   ├── Hero.tsx            # Имя, роль, CTA-кнопки, языко-зависимое CV
│   │   ├── About.tsx
│   │   ├── Skills.tsx
│   │   ├── Portfolio.tsx       # Секция с вкладками: проекты / олимпиады / опыт
│   │   └── Contact.tsx         # Контактные карточки
│   ├── portfolio/              # Содержимое вкладок и общие элементы
│   │   ├── ProjectList.tsx     # Карточки проектов + открытие модалки
│   │   ├── ProjectModal.tsx    # Модалка проекта
│   │   ├── ProjectMedia.tsx    # Видео с постером или изображение
│   │   ├── OlympiadList.tsx    # Вкладка «Олимпиады»
│   │   ├── ExperienceList.tsx  # Вкладка «Опыт работы»
│   │   ├── EntryCard.tsx       # Карточка олимпиады / места работы
│   │   ├── Card.tsx            # Оболочка карточки (glow, shimmer, клавиатура)
│   │   ├── ExternalLinks.tsx   # Кнопки внешних ссылок с переводом подписей
│   │   ├── TagList.tsx
│   │   └── FeaturedBadge.tsx
│   └── lab/
│       └── Terminal.tsx        # Snap-скролл терминал из 6 экранов с анимацией печати
├── hooks/
│   └── usePreloadPreviews.ts   # Фоновая подгрузка превью проектов
├── data/
│   ├── portfolio.ts            # Проекты, олимпиады, опыт: ссылки, теги, медиа
│   └── skills.ts               # Группы навыков, стаж AI-инструментов
├── contexts/
│   ├── LanguageContext.tsx     # lang, toggle, tr()
│   └── ThemeContext.tsx
└── lib/
    ├── duration.ts             # Форматирование стажа («1,5 года» / «1.5 yrs»)
    └── translations.ts         # Все строки интерфейса для EN и RU
```

---

## Публичные ресурсы

```
public/
├── cv/                         # PDF-резюме (RU / EN)
├── certificates/               # Сертификаты олимпиад
└── projects/
    ├── tramplin.mp4 / .webp    # Видео-превью AI-платформы + постер
    ├── epidemic.mp4 / .webp    # Видео-превью симуляции распространения болезни + постер
    ├── solar_system.mp4 / .webp # Видео-превью Солнечной системы + постер
    ├── fractals.webp           # Превью симулятора фракталов
    ├── weather.webp            # Скриншот HTML-отчёта Weather by Country
    ├── aqa.webp                # Скриншот из автотестов виджета Учи.ру
    ├── tg-bot.webp             # Приветственная картинка Telegram-бота
    ├── integrals.png           # Превью вычислительной математики
    └── mp3.svg                 # Превью редактора MP3-метаданных (вектор)
```

---

## Локальная разработка

```bash
npm install
npm run dev
```

Откройте [http://localhost:3000](http://localhost:3000).

---

## Технические заметки

**Тема без мигания** — inline-`<script>` в `<head>` синхронно выполняет однострочник в `<head>` до гидратации React. Он читает `localStorage` и при необходимости добавляет `class="dark"` на `<html>`. `suppressHydrationWarning` предотвращает конфликт гидратации React на узле `<html>`.

**Route groups** — группа `(portfolio)` добавляет `Navbar` только к маршрутам главной страницы. `/lab` находится вне группы и рендерится без какого-либо обрамления.

**Кастомный курсор** — SVG в виде data-URI, задан через CSS `cursor: url(...)`. Никакого JavaScript, никаких лагов. `cursor: inherit` на всех интерактивных элементах (включая `input`, `textarea`, `select`) сохраняет стрелку вместо браузерной «руки».

**Свечение карточек** — `onMouseMove` записывает CSS custom properties `--mouse-x` / `--mouse-y` на элемент карточки. Псевдоэлемент `::before` использует `radial-gradient` с центром в этих координатах. Активно только в тёмной теме через `:where(.dark) .card-glow::before`.

**Блокировка скролла body** — при открытии модалки проекта применяется `document.body.style.position = "fixed"` + `top: -${scrollY}px`. Обычного `overflow: hidden` недостаточно на iOS Safari — `position: fixed` единственный надёжный метод. Сохранённый `scrollY` восстанавливается при закрытии, чтобы страница не прыгала наверх.

**Позиция изображения в модалке** — у изображения можно задать опциональное поле `media.position` (например, `"left center"`). Оно передаётся в `<Image style={{ objectPosition }}>`, чтобы широкие скриншоты обрезались с нужного края, а не всегда по центру.

**Терминал /lab** — `IntersectionObserver` с `threshold: 0.6` запускает `setInterval`-«печатную машинку» для каждого экрана. Строки вывода появляются со ступенчатым `animation-delay`. Скролл-контейнер использует `scroll-snap-type: y mandatory`, поэтому каждая секция «прилипает» к экрану. Всего шесть экранов: `whoami`, `cat stack.json`, `git log`, `cat contact`, `cat readme.md`, `uptime`.

**Медиа в модалке** — `media` — размеченное объединение: `{ type: "image" }` или `{ type: "video", poster }`, поэтому TypeScript не даст добавить видео без постера. Видео — `<video autoPlay loop muted playsInline>` (ведёт себя как GIF), MP4 с `+faststart`, чтобы воспроизведение начиналось до полной загрузки. Изображения до `onLoad` перекрываются `animate-pulse`-заглушкой.

**Страница 404** — `not-found.tsx` — клиентский компонент, отрисовывающий фейковый интерактивный терминал. Поддерживает набор команд (`help`, `ls`, `pwd`, `whoami`, `git blame`, `man lost` и др.) с историей команд по `↑ / ↓`. `cd /` и `exit` перенаправляют на главную через 700 мс. CSS glitch-анимация срабатывает на заголовке «404» примерно каждые 5 секунд.

**Производительность** — `browserslist` в `package.json` нацелен на Chrome/Edge 92+, Firefox 90+, Safari 15.4+. Это указывает Next.js/SWC не генерировать полифиллы для `Array.prototype.at`, `.flat`, `.flatMap`, `Object.fromEntries`, экономя ~14 КиБ лишнего JavaScript.
