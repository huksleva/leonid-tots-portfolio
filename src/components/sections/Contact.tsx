"use client";

import AnimateOnScroll from "@/components/AnimateOnScroll";
import { useLang } from "@/contexts/LanguageContext";

const links = [
  {
    label: "Email",
    value: "leonid005xc@gmail.com",
    href: "mailto:leonid005xc@gmail.com",
  },
  {
    label: "Telegram",
    value: "@pots135",
    href: "https://t.me/pots135",
  },
  {
    label: "GitHub",
    value: "github.com/huksleva",
    href: "https://github.com/huksleva",
  },
];

export default function Contact() {
  const { tr } = useLang();
  const c = tr.contact;

  return (
    <section id="contacts" className="px-6 py-24">
      <div className="mx-auto max-w-4xl">
        <AnimateOnScroll>
          <h2 className="mb-4 font-mono text-sm uppercase tracking-widest text-zinc-600 dark:text-zinc-400">
            {c.title}
          </h2>
        </AnimateOnScroll>
        <AnimateOnScroll delay={100}>
          <p className="mb-12 text-zinc-700 dark:text-zinc-400">{c.description}</p>
        </AnimateOnScroll>

        {/* Contact cards */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          {links.map(({ label, value, href }, i) => (
            <AnimateOnScroll key={label} delay={200 + i * 100} className="flex flex-col">
              <a
                href={href}
                target={href.startsWith("http") ? "_blank" : undefined}
                rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
                className="group flex flex-1 flex-col gap-1 rounded-xl border border-zinc-200 bg-zinc-50/80 px-6 py-5 transition-colors hover:border-zinc-400 dark:border-zinc-800 dark:bg-zinc-900/50 dark:hover:border-zinc-600"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs uppercase tracking-wider text-zinc-600 dark:text-zinc-400">
                    {label}
                  </span>
                  <span className="text-xs text-zinc-600 transition-colors group-hover:text-zinc-900 dark:text-zinc-400 dark:group-hover:text-zinc-100">
                    ↗
                  </span>
                </div>
                <span className="text-sm text-zinc-800 dark:text-zinc-200">{value}</span>
              </a>
            </AnimateOnScroll>
          ))}
        </div>

        {/*
          Форма временно отключена.
          Можно будет вернуть позже, настроив надёжный сервис (например, Telegram-бот).
        */}
      </div>
    </section>
  );
}
