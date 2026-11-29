"use client";

import Link from "next/link";
import { useLang } from "@/contexts/LanguageContext";

const LETTER = {
  en: {
    back: "← Back",
    date: "Saint Petersburg, 2026",
    greeting: "Hello,",
    paragraphs: [
      "My name is Leonid Tots, and I'm a C++ developer from Saint Petersburg. I'm a third-year student of Informatics and Computer Engineering at Herzen University, looking for a C++ developer internship.",
      "My main languages are C and C++: I parse binary formats (an ID3v2 tag editor in C11 with CMake, ctest, and CI) and implement numerical methods in C++. I also write C# — Win32 API automation with OCR — and Python: FastAPI and PostgreSQL. This portfolio is built with TypeScript, React, and Next.js.",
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
      "Меня зовут Леонид Тоц, я C++-разработчик из Санкт-Петербурга. Сейчас учусь на третьем курсе по направлению «Информатика и вычислительная техника» в Герценовском университете и ищу стажировку C++-разработчика.",
      "Основные языки — C и C++: разбираю бинарные форматы (редактор ID3v2-тегов на C11 с CMake, ctest и CI) и реализую численные методы на C++. Также пишу на C# — автоматизация через Win32 API с распознаванием текста — и на Python: FastAPI и PostgreSQL. Это портфолио написано на TypeScript, React и Next.js.",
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
          className="mb-12 inline-block font-mono text-xs text-zinc-400 transition-colors hover:text-zinc-600 dark:hover:text-zinc-300"
        >
          {l.back}
        </Link>

        {/* Letter */}
        <article className="space-y-6 text-base leading-7 text-zinc-700 dark:text-zinc-300">
          {/* Date */}
          <p className="font-mono text-sm text-zinc-400">{l.date}</p>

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
            <ul className="space-y-1 font-mono text-sm text-zinc-500 dark:text-zinc-400">
              <li>
                <a
                  href="mailto:leonid005xc@gmail.com"
                  className="transition-colors hover:text-zinc-700 dark:hover:text-zinc-200"
                >
                  leonid005xc@gmail.com
                </a>
              </li>
              <li>
                <a
                  href="https://t.me/pots135"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-zinc-700 dark:hover:text-zinc-200"
                >
                  t.me/pots135
                </a>
              </li>
              <li>
                <a
                  href="https://github.com/huksleva"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-zinc-700 dark:hover:text-zinc-200"
                >
                  github.com/huksleva
                </a>
              </li>
              <li>
                <a
                  href={l.resumeHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-zinc-700 dark:hover:text-zinc-200"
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
