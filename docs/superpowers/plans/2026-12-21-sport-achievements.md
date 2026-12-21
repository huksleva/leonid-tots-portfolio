# Страница спортивных достижений — план реализации

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Кнопка «Спорт» на главной ведёт на страницу `/sport` в стиле табло вылетов; переход — круг, раскрывающийся из кнопки, обратный переход — круг, схлопывающийся в кнопку.

**Architecture:** Отдельный маршрут `src/app/sport/` (статический экспорт, как `/all-projects`). Переход — встроенные View Transitions между документами: на клик кнопки центр сохраняется в `sessionStorage`, а инлайн-скрипт в `<head>` в событии `pagereveal` анимирует `::view-transition-new(root)` / `::view-transition-old(root)` через `clip-path: circle()`. Эффект «перещёлкивания» — клиентский компонент на `requestAnimationFrame`. Чистая логика вынесена в модули без импортов и покрыта тестами на встроенном `node:test`.

**Tech Stack:** Next.js 16 (static export), React 19, TypeScript, Tailwind CSS 4, `node --test` (встроен в Node 22, новых зависимостей нет).

**Spec:** `docs/superpowers/specs/2026-12-21-sport-achievements-design.md`

## Global Constraints

- Новых npm-зависимостей нет.
- Тексты — на `en` и `ru` в `src/lib/translations.ts`; `ru` должен иметь те же ключи, что `en`.
- Цвета страницы: белый текст на чёрном (`#0a0a0a` / `zinc-950`) в обеих темах; кнопка на главной — `bg-zinc-900 text-white`, в тёмной теме `bg-white text-zinc-900`.
- Все стили страницы — в одном файле `src/components/sport/sport.css` (дизайн временный, будет переделан).
- При `prefers-reduced-motion: reduce` и в браузерах без cross-document View Transitions страница открывается без анимации, текст табло виден сразу.
- Переход к архиву проектов (`/all-projects`) не должен измениться.
- Выдуманные достижения не попадают в `main`. Работа идёт в ветке `feature/sport-page`; временные записи помечены `// TODO: заменить реальными данными` и заменяются в Task 6.
- Сканы: `public/sport/<id>.webp` (~1600 px по ширине) или `.pdf` до ~500 КБ.
- После каждой задачи: `npx tsc --noEmit`, `npm run lint`, `npm test` — без ошибок. Prettier в проекте не установлен; форматирование — по `.prettierrc.json` и `.editorconfig` вручную.

## Review Focus

- Прямой заход на `/sport` (по ссылке, после перезагрузки) — без круга, страница просто видна. Тест: `pickTransition` без записи возвращает `null` (Task 2).
- Устаревшая запись в `sessionStorage` (кликнули кнопку, но навигация отменилась) не должна запускать круг при следующем переходе по другой ссылке. Тест: запись старше 5 с игнорируется (Task 2).
- Переход главная ↔ `/all-projects` после посещения `/sport` выглядит как раньше. Ручная проверка в Task 3, шаг 5.
- Пользователь с «уменьшить движение»: ни круга, ни перещёлкивания. Тест `flapFrame` с `progress >= 1`; ручная проверка в Task 4.
- Узкий экран (375 px): таблица не вылезает за экран, кнопка «Спорт» переносится под вкладки. Ручная проверка в Task 5.

---

### Task 1: Ветка, тестовый раннер, данные и тексты

**Files:**
- Modify: `package.json` (скрипт `test`)
- Modify: `tsconfig.json` (`"allowImportingTsExtensions": true` — нужно, чтобы тесты импортировали `./x.ts`, как требует Node)
- Create: `src/data/sport.ts`
- Modify: `src/lib/translations.ts` (ключ `sport` в `en` и `ru`)
- Create: `public/sport/` (сканы)

**Interfaces:**
- Produces:
  - `type SportAchievementId = keyof (typeof t)["en"]["sport"]["achievements"]`
  - `type SportAchievement = { id: SportAchievementId; year: number; place: number | null; scan: string }` — `scan` это путь от `public`, например `/sport/city-swim-2024.webp`; `place: null` — для разрядов и участия.
  - `export const sportAchievements: SportAchievement[]` — порядок в массиве = порядок на табло (самые значимые первыми).
  - `tr.sport`: `{ title, button, back, columns: { place, competition, sport, year }, openScan, pdfFallback, achievements: Record<id, { competition: string; sport: string; result: string }> }`

- [ ] **Step 1:** `git switch -c feature/sport-page`
- [ ] **Step 2:** В `package.json` добавить `"test": "node --experimental-strip-types --test \"src/**/*.test.ts\""`; в `tsconfig.json` — `"allowImportingTsExtensions": true`.
- [ ] **Step 3:** Добавить `sport` в `translations.ts` (оба языка) и `src/data/sport.ts` с 3 временными записями (помечены TODO). `title`: «Спорт» / "Sport", `button`: «Спорт →» / "Sport →", `back`: «← На главную» / "← Home".
- [ ] **Step 4:** Проверка: `npx tsc --noEmit` и `npm run lint` — без ошибок; `npm test` — «no test files» или 0 тестов, без падения.
- [ ] **Step 5:** Commit: `git add package.json tsconfig.json src/data/sport.ts src/lib/translations.ts && git commit -m "Добавить данные и тексты спортивных достижений"`

### Task 2: Логика перехода (чистые функции)

**Files:**
- Create: `src/lib/sportTransition.ts` — без импортов, чтобы функции можно было встроить в инлайн-скрипт через `toString()`.
- Test: `src/lib/sportTransition.test.ts`

**Interfaces:**
- Produces:
  - `const SPORT_TRANSITION_KEY = "sport-transition"`, `const SPORT_ORIGIN_KEY = "sport-origin"`
  - `type SportTransitionRecord = { direction: "enter" | "leave"; x: number; y: number; at: number }` — `x`, `y` — центр кнопки во viewport (px), `at` — `Date.now()`.
  - `function circleRadius(x: number, y: number, width: number, height: number): number` — расстояние до самого дальнего угла.
  - `function pickTransition(raw: string | null, now: number, pathname: string): SportTransitionRecord | null` — возвращает запись, только если JSON валиден, `now - at <= 5000`, и `direction === "enter"` при `pathname === "/sport"` (или `/sport/`), `direction === "leave"` при `pathname === "/"`. Иначе `null`.

- [ ] **Step 1: Тесты** (`node:test` + `node:assert/strict`, импорт `./sportTransition.ts`):
  - `circleRadius(0, 0, 300, 400) === 500`; `circleRadius(150, 200, 300, 400) === 250`.
  - `pickTransition(null, 0, "/sport") === null`.
  - `pickTransition("{bad", 0, "/sport") === null`.
  - запись `{direction:"enter",x:10,y:20,at:1000}`: при `now=2000, "/sport"` → равна записи; при `"/sport/"` → равна записи; при `now=7001` → `null`; при `"/"` → `null`; при `"/all-projects"` → `null`.
  - запись `leave` при `"/"` → равна записи; при `"/sport"` → `null`.
- [ ] **Step 2:** `npm test` — FAIL (модуль не найден).
- [ ] **Step 3:** Реализовать три экспорта в `src/lib/sportTransition.ts`.
- [ ] **Step 4:** `npm test` — PASS; `npx tsc --noEmit` — без ошибок.
- [ ] **Step 5:** Commit: `Добавить логику перехода к странице спорта`

### Task 3: Анимация круга и кнопка на главной

**Files:**
- Create: `src/lib/sportTransitionScript.ts`
- Modify: `src/app/layout.tsx` (второй инлайн-скрипт в `<head>` рядом с `compositedViewTransitionsScript`)
- Create: `src/components/sport/SportLink.tsx`
- Modify: `src/components/sections/Portfolio.tsx` (ряд вкладок)
- Create: `src/components/sport/sport.css`

**Interfaces:**
- Consumes: `SPORT_TRANSITION_KEY`, `circleRadius`, `pickTransition`, `SportTransitionRecord` (Task 2); `tr.sport.button` (Task 1).
- Produces: `export const sportTransitionScript: string`; компонент `SportLink` (без пропсов); CSS-класс `.sport-page` для корня страницы (используется в Task 4).

- [ ] **Step 1:** `sportTransitionScript` собирается как ``(${install.toString()})(${pickTransition}, ${circleRadius}, "${SPORT_TRANSITION_KEY}")`` — функции передаются в IIFE, потому что инлайн-скрипт не может импортировать модули. `install` вешает `pagereveal`: берёт `pickTransition(sessionStorage.getItem(key), Date.now(), location.pathname)`, удаляет ключ, и если запись есть и `event.viewTransition` есть — в `viewTransition.ready` отменяет существующие анимации `::view-transition-old(root)`/`::view-transition-new(root)` и запускает через `document.documentElement.animate`:
  - `enter`: `::view-transition-new(root)` — `clip-path: circle(0 at Xpx Ypx)` → `circle(Rpx at Xpx Ypx)`, 700 мс, `cubic-bezier(.7,0,.2,1)`; `::view-transition-old(root)` — без анимации (`opacity: 1`).
  - `leave`: `::view-transition-old(root)` поверх (`z-index` задаётся в `sport.css` классом на `<html>`, см. шаг 3) — `circle(R)` → `circle(0)`, 600 мс, та же кривая; `new(root)` статичен.
  - При `prefers-reduced-motion: reduce` скрипт ничего не делает.
- [ ] **Step 2:** `SportLink`: `<a href="/sport">` (обычная ссылка, как у архива: нужен переход между документами), классы из Global Constraints, `rounded-md px-4 py-1.5 text-sm font-medium`. `onClick` пишет в `sessionStorage` запись `enter` с центром `getBoundingClientRect()` кнопки под ключом `SPORT_TRANSITION_KEY` и те же `{x, y}` под ключом `sport-origin` (константа `SPORT_ORIGIN_KEY` в `sportTransition.ts`; нужна для обратного перехода в Task 4). В `Portfolio.tsx` обернуть tablist и ссылку в `div className="mb-8 flex flex-wrap items-center gap-3"`, `mb-8` перенести с tablist на обёртку, ссылке — `sm:ml-auto`. Ссылка вне `role="tablist"`.
- [ ] **Step 3:** `sport.css`: `@view-transition { navigation: auto; }` внутри `@media (prefers-reduced-motion: no-preference)`; `html.sport-leaving::view-transition-old(root) { z-index: 1; }` — класс `sport-leaving` ставит скрипт на `<html>` при `leave` и снимает в `transition.finished`. Импортировать `sport.css` в `SportLink.tsx`.
- [ ] **Step 4:** Временная страница `src/app/sport/page.tsx` с заголовком (полная — в Task 4), чтобы проверить переход.
- [ ] **Step 5: Ручная проверка** в `npm run dev`, Chrome: клик по «Спорт» — круг из кнопки; «назад» в браузере — круг схлопывается к кнопке; затем главная → архив проектов → назад: анимация архива прежняя; прямой заход на `/sport` — без круга.
- [ ] **Step 6:** `npx tsc --noEmit`, `npm run lint`, `npm test` — без ошибок. Commit: `Добавить кнопку «Спорт» и переход кругом`

### Task 4: Табло с эффектом перещёлкивания

**Files:**
- Create: `src/lib/flap.ts`
- Test: `src/lib/flap.test.ts`
- Create: `src/components/sport/FlapText.tsx`
- Create: `src/components/sport/SportBoard.tsx`
- Modify: `src/app/sport/page.tsx`
- Modify: `src/components/sport/sport.css`

**Interfaces:**
- Consumes: `sportAchievements`, `SportAchievement` (Task 1), `tr.sport` (Task 1).
- Produces:
  - `const FLAP_CHARS: string` — `"АБВГДЕЖЗИКЛМНОПРСТУФХЦЧШЭЮЯABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789"`.
  - `function flapFrame(target: string, progress: number, randomChar: () => string): string` — символ `i` уже «встал», если `progress >= (i + 1) / target.length`; иначе `randomChar()`. Пробелы и знаки препинания не перещёлкиваются никогда. `progress` ограничивается `[0, 1]`.
  - `FlapText({ text, delay }: { text: string; delay: number })` — показывает `flapFrame` по `requestAnimationFrame` за 600 мс после `delay` мс; визуальный текст `aria-hidden`, рядом `<span className="sr-only">{text}</span>`; при `prefers-reduced-motion: reduce` сразу `text`.
  - `SportBoard({ onSelect }: { onSelect: (a: SportAchievement) => void })`.

- [ ] **Step 1: Тесты `flap.test.ts`:** `flapFrame("ABC", 1, () => "X") === "ABC"`; `flapFrame("ABC", 0, () => "X") === "XXX"`; `flapFrame("ABC", 0.34, () => "X") === "AXX"`; `flapFrame("A B", 0, () => "X") === "X X"`; `flapFrame("AB", 5, () => "X") === "AB"`; `flapFrame("AB", -1, () => "X") === "XX"`.
- [ ] **Step 2:** `npm test` — FAIL.
- [ ] **Step 3:** Реализовать `flap.ts`, затем `FlapText`.
- [ ] **Step 4:** `npm test` — PASS.
- [ ] **Step 5:** `SportBoard` — `<table>` с `<caption className="sr-only">`, заголовки из `tr.sport.columns`, строка на достижение: место (`place ?? result`), соревнование, вид, год — каждое через `FlapText` с `delay = 400 + index * 120` (начинается после круга). Строка — `<button>` внутри первой ячейки на всю строку (через `::after` на строке) для доступности с клавиатуры; место `1` — класс `.flap-gold` (`#facc15`). Внешний вид — по макету A (`.superpowers/brainstorm/…/tablo-variants.html`): плитки `#18181b`, рамка `#27272a`, горизонтальная «щель» по середине плитки, моноширинный шрифт Geist Mono (`font-mono`). На ширине < 640 px год и вид спорта уходят второй строкой под соревнование.
- [ ] **Step 6:** `page.tsx`: `metadata` (`title: "Спорт — Леонид Тоц"`, `alternates.canonical: "/sport"`), корень `<main id="main-content" className="sport-page min-h-dvh …">` с фоном `#0a0a0a` и белым текстом в обеих темах, ссылка `tr.sport.back` на `/` (её `onClick` пишет запись `leave` с центром кнопки «Спорт» — центр берётся из исходной записи `enter`, сохранённой при входе в `sessionStorage` под ключом `sport-origin`), заголовок `tr.sport.title`, `SportBoard`. Клиентская часть — в `src/components/sport/SportPage.tsx` (`"use client"`), `page.tsx` остаётся серверным, как у `/all-projects`.
  - Кнопка «назад» браузера тоже должна схлопывать круг: на `/sport` повесить `pageswap` → записать `leave` из `sport-origin`, если `event.activation?.entry.url` ведёт на `/`.
- [ ] **Step 7: Ручная проверка:** табло появляется после круга, буквы перещёлкиваются и встают слева направо; с эмуляцией reduced motion (DevTools → Rendering) — текст сразу; скринридер-дерево (`read_page`) содержит итоговые тексты.
- [ ] **Step 8:** `npx tsc --noEmit`, `npm run lint`, `npm test`. Commit: `Добавить табло спортивных достижений`

### Task 5: Окно со сканом и адаптив

**Files:**
- Create: `src/components/sport/ScanModal.tsx`
- Modify: `src/components/sport/SportPage.tsx`

**Interfaces:**
- Consumes: `Modal` (`src/components/portfolio/Modal.tsx`: `labelledBy`, `onClose`, `className`, `children`), `SportAchievement`.
- Produces: `ScanModal({ achievement, onClose }: { achievement: SportAchievement; onClose: () => void })`.

- [ ] **Step 1:** `ScanModal`: заголовок — соревнование и год; если `scan` оканчивается на `.pdf` — `<iframe title=… src={scan}>` и под ним ссылка `tr.sport.pdfFallback` («Открыть PDF») с `target="_blank" rel="noopener"`; иначе `<img alt={…} src={scan} loading="lazy">` с `object-contain`. Размер: `w-full max-w-3xl h-[85vh]`.
- [ ] **Step 2:** В `SportPage` состояние `selected: SportAchievement | null`, `onSelect` из `SportBoard` открывает окно.
- [ ] **Step 3: Ручная проверка:** клик по строке и Enter на строке открывают скан; Escape и клик по фону закрывают, фокус возвращается на строку; на 375 px таблица не шире экрана, кнопка «Спорт» на главной — под вкладками.
- [ ] **Step 4:** `npx tsc --noEmit`, `npm run lint`, `npm test`. Commit: `Добавить просмотр скана грамоты`

### Task 6: Реальные данные и выпуск

**Files:**
- Modify: `src/data/sport.ts`, `src/lib/translations.ts`
- Create: `public/sport/*`
- Modify: `public/sitemap.xml` (`https://leonidtots.dev/sport`)
- Modify: `.gitignore` (добавить `.superpowers/`)

- [ ] **Step 1:** Получить от пользователя по каждой грамоте: соревнование, вид спорта, год, результат, файл скана. Положить сканы в `public/sport/`, проверить размер (`ls -la public/sport`, каждый ≤ ~500 КБ).
- [ ] **Step 2:** Заменить временные записи и тексты (en + ru), убрать все `TODO: заменить`. Проверка: `grep -rn "TODO: заменить" src` — пусто.
- [ ] **Step 3:** `npx tsc --noEmit`, `npm run lint`, `npm test`, `npm run build` — без ошибок; в `out/sport/` есть `index.html`.
- [ ] **Step 4:** Commit, затем по согласованию с пользователем — слияние `feature/sport-page` в `main` и push.
