import type { Metadata } from "next";
import "./globals.css";
import { LanguageProvider } from "@/contexts/LanguageContext";
import { ThemeProvider } from "@/contexts/ThemeContext";

import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";

const geistSans = GeistSans;
const geistMono = GeistMono;

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://leonidtots.dev";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Тоц Леонид — C++-разработчик, портфолио | Leonid Tots",
  description:
    "Портфолио Тоц Леонида — C++-разработчика. Проекты на C, C++, C# и Python. Ищу стажировку C++-разработчика.",
  icons: {
    icon: [{ url: "/favicon.ico", sizes: "any" }],
  },
  authors: [{ name: "Leonid Tots" }],
  keywords: [
    "Тоц Леонид",
    "Леонид Тоц",
    "Leonid Tots",
    "C++-разработчик",
    "стажировка C++-разработчика",
    "разработчик ПО",
    "портфолио разработчика",
    "junior разработчик",
    "C++ developer",
    "C++ internship",
    "software developer",
    "portfolio",
  ],
  alternates: {
    canonical: siteUrl,
  },
  robots: { index: true, follow: true },
  openGraph: {
    title: "Тоц Леонид — C++-разработчик, портфолио | Leonid Tots",
    description:
      "Портфолио Тоц Леонида — C++-разработчика. Проекты на C, C++, C# и Python. Ищу стажировку.",
    type: "website",
    locale: "ru_RU",
    alternateLocale: "en_US",
    url: siteUrl,
    siteName: "Портфолио Тоц Леонида",
  },
  twitter: {
    card: "summary",
    title: "Тоц Леонид — C++-разработчик, портфолио",
    description:
      "Портфолио Тоц Леонида — C++-разработчика. C, C++, C#, Python.",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Леонид Тоц",
  alternateName: ["Leonid Tots", "Тоц Леонид"],
  jobTitle: "C++-разработчик",
  description: "C++-разработчик. Проекты на C, C++, C# и Python.",
  url: siteUrl,
  email: "leonid005xc@gmail.com",
  sameAs: [
    "https://github.com/huksleva",
    "https://t.me/pots135",
  ],
  knowsAbout: ["C++", "C", "C#", "Python", "CMake", "Win32 API", "FastAPI", "PostgreSQL", "Docker", "Git"],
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
