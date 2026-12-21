"use client";

import Link from "next/link";
import { useLang } from "@/contexts/LanguageContext";

const LETTER = {
  en: {
    back: "← Back",
    date: "Saint Petersburg, 2026",
    greeting: "Hello,",
    paragraphs: [
      "My name is Leonid Tots, and I'm a Python backend developer from Saint Petersburg. I'm a third-year student of Informatics and Computer Engineering at Herzen University, looking for a Python backend developer internship.",
      "My main language is Python: I build REST APIs on FastAPI with PostgreSQL (SQLAlchemy, Alembic), package services in Docker Compose, and set up CI in GitHub Actions. I also write Python CLI tools and simulations with NumPy and Matplotlib. Besides Python, I write C and C++ (an ID3v2 tag editor in C11, numerical methods) and C# (Win32 API automation with OCR). This portfolio is built with TypeScript, React, and Next.js.",
      "One project I'm proud of: together with a classmate, I won 2nd place at a student hackathon with Tramplin — an AI-powered career development platform. The project was covered by the university press. We both worked across the full stack: FastAPI, PostgreSQL, SQLAlchemy, Docker, and CI in GitHub Actions.",
      "I want to grow as a developer alongside experienced people, solve real problems, and write code I can be proud of. I'm ready to start with smaller tasks and take on more responsibility over time.",
    ],
    closing: "Best regards,",
    name: "Leonid Tots",
    resumeLabel: "CV",
    resumeHref: "/cv/leonid-tots-en.pdf",
  },
  ru: {
    back: "← Назад",
    date: "Санкт-Петербург, 2026",
    greeting: "Здравствуйте,",
    paragraphs: [
      "Меня зовут Леонид Тоц, я Python backend-разработчик из Санкт-Петербурга. Сейчас учусь на третьем курсе по направлению «Информатика и вычислительная техника» в Герценовском университете и ищу стажировку Python backend-разработчика.",
      "Основной язык — Python: пишу REST API на FastAPI с PostgreSQL (SQLAlchemy, Alembic), упаковываю сервисы в Docker Compose и настраиваю CI в GitHub Actions. Также пишу на Python CLI-утилиты и симуляции с NumPy и Matplotlib. Кроме Python, пишу на C и C++ (редактор ID3v2-тегов на C11, численные методы) и C# (автоматизация через Win32 API с распознаванием текста). Это портфолио написано на TypeScript, React и Next.js.",
      "Из значимых проектов: вдвоём с одногруппником заняли второе место на студенческом хакатоне с Tramplin — AI-платформой карьерного развития. О платформе написали университетские СМИ. Мы оба работали на всём стеке: FastAPI, PostgreSQL, SQLAlchemy, Docker, CI в GitHub Actions.",
      "Хочу расти как разработчик в команде с опытными людьми, решать реальные задачи и писать код, которым можно гордиться. Готов начинать с небольших задач и постепенно брать больше ответственности.",
    ],
    closing: "С уважением,",
    name: "Леонид Тоц",
    resumeLabel: "Резюме",
    resumeHref: "/cv/leonid-tots-ru.pdf",
  },
} as const;

export default function CoverLetterPage() {
  const { lang } = useLang();
  const l = LETTER[lang];

  return (
    <div className="min-h-screen px-6 py-12">
      <div className="mx-auto max-w-2xl">
        {/* Back link */}
        <Link
          href="/"
          className="mb-12 inline-block font-mono text-xs text-zinc-600 dark:text-zinc-400 transition-colors hover:text-zinc-900 dark:hover:text-zinc-100"
        >
          {l.back}
        </Link>

        {/* Letter */}
        <article className="space-y-6 text-base leading-7 text-zinc-800 dark:text-zinc-200">
          {/* Date */}
          <p className="font-mono text-sm text-zinc-600 dark:text-zinc-400">{l.date}</p>

          {/* Greeting */}
          <p>{l.greeting}</p>

          {/* Body */}
          {l.paragraphs.map((p, i) => (
            <p key={i}>{p}</p>
          ))}

          {/* Closing */}
          <div className="pt-4">
            <p className="mb-1">{l.closing}</p>
            <p className="font-semibold text-zinc-900 dark:text-zinc-100">
              {l.name}
            </p>
          </div>

          {/* Contacts */}
          <div className="border-t border-zinc-100 pt-6 dark:border-zinc-800">
            <ul className="space-y-1 font-mono text-sm text-zinc-600 dark:text-zinc-400">
              <li>
                <a
                  href="mailto:leonid005xc@gmail.com"
                  className="transition-colors hover:text-zinc-900 dark:hover:text-zinc-100"
                >
                  leonid005xc@gmail.com
                </a>
              </li>
              <li>
                <a
                  href="https://t.me/pots135"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-zinc-900 dark:hover:text-zinc-100"
                >
                  t.me/pots135
                </a>
              </li>
              <li>
                <a
                  href="https://github.com/huksleva"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-zinc-900 dark:hover:text-zinc-100"
                >
                  github.com/huksleva
                </a>
              </li>
              <li>
                <a
                  href={l.resumeHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-zinc-900 dark:hover:text-zinc-100"
                >
                  {l.resumeLabel} ↗
                </a>
              </li>
            </ul>
          </div>
        </article>
      </div>
    </div>
  );
}
