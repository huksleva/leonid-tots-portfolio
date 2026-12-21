import type { Metadata } from "next";
import "./globals.css";
import { LanguageProvider } from "@/contexts/LanguageContext";
import { ThemeProvider } from "@/contexts/ThemeContext";
import { compositedViewTransitionsScript } from "@/lib/compositedViewTransitions";
import { sportTransitionScript } from "@/lib/sportTransitionScript";
import { introGateScript } from "@/lib/introGate";

import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";

const geistSans = GeistSans;
const geistMono = GeistMono;

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://leonidtots.dev";
const fullName = "Тоц Леонид Александрович";
const role = "Python backend-разработчик";
const title = `${fullName} — ${role}`;
const description =
  "Тоц Леонид Александрович — Python backend-разработчик. Создаю REST API на FastAPI с PostgreSQL и Docker. Ищу стажировку в backend-разработке.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  icons: {
    icon: [{ url: "/favicon.ico", sizes: "any" }],
  },
  authors: [{ name: fullName }],
  keywords: [
    fullName,
    "Тоц Леонид",
    "Леонид Тоц",
    "Leonid Tots",
    "Python-разработчик",
    "Python backend-разработчик",
    "стажировка Python-разработчика",
    "разработчик ПО",
    "портфолио разработчика",
    "junior разработчик",
    "Python developer",
    "Python backend developer",
    "Python internship",
    "software developer",
    "portfolio",
  ],
  alternates: {
    canonical: siteUrl,
  },
  robots: { index: true, follow: true },
  openGraph: {
    title,
    description,
    type: "website",
    locale: "ru_RU",
    alternateLocale: "en_US",
    url: siteUrl,
    siteName: "Портфолио Тоц Леонида",
  },
  twitter: {
    card: "summary",
    title,
    description,
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: fullName,
  alternateName: ["Леонид Тоц", "Leonid Tots", "Тоц Леонид"],
  jobTitle: role,
  description,
  url: siteUrl,
  email: "leonid005xc@gmail.com",
  sameAs: [
    "https://github.com/huksleva",
    "https://t.me/pots135",
  ],
  knowsAbout: ["Python", "FastAPI", "PostgreSQL", "SQLAlchemy", "Docker", "GitHub Actions", "Git", "C++", "C", "C#"],
  nationality: "Russian",
  inLanguage: "ru",
};

export default function RootLayout({
                                     children,
                                   }: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="ru"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
    <head>
      <script
        dangerouslySetInnerHTML={{
          __html: `(function(){if(localStorage.getItem('theme')!=='light')document.documentElement.classList.add('dark');})();`,
        }}
      />
      <script dangerouslySetInnerHTML={{ __html: compositedViewTransitionsScript }} />
      <script dangerouslySetInnerHTML={{ __html: sportTransitionScript }} />
      <script dangerouslySetInnerHTML={{ __html: introGateScript }} />
    </head>
    <body className="min-h-full flex flex-col bg-white text-zinc-900 dark:bg-zinc-950 dark:text-zinc-100">
    <LanguageProvider>
      <ThemeProvider>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <a
          href="#main-content"
          className="sr-only focus-visible:not-sr-only focus-visible:fixed focus-visible:top-4 focus-visible:left-4 focus-visible:z-100 focus-visible:rounded-lg focus-visible:bg-zinc-100 focus-visible:px-4 focus-visible:py-2 focus-visible:text-sm focus-visible:font-medium focus-visible:text-zinc-900"
        >
          Skip to main content
        </a>
        {children}
      </ThemeProvider>
    </LanguageProvider>
    </body>
    </html>
  );
}
