import type { t } from "@/lib/translations";

type PortfolioTexts = (typeof t)["en"]["portfolio"];

export type PortfolioTab = keyof PortfolioTexts["tabs"];

export type LinkKind = keyof PortfolioTexts["links"];

export type ExternalLink = {
  kind: LinkKind;
  href: string;
};

/** Prize places, shown in the colour of the medal. */
export type PrizePlace = 1 | 2 | 3;

export type ProjectId = keyof PortfolioTexts["projects"];

export type ProjectMedia =
  | { type: "image"; src: string; position?: string }
  | { type: "video"; src: string; poster: string };

export type Project = {
  id: ProjectId;
  name: string;
  tags: string[];
  links: ExternalLink[];
  place?: PrizePlace;
  media?: ProjectMedia;
};

export type OlympiadId = keyof PortfolioTexts["olympiads"];

export type Olympiad = {
  id: OlympiadId;
  tags: string[];
  links: ExternalLink[];
  place?: PrizePlace;
  /** Fragment of the certificate for the full list, 10:7. */
  preview?: string;
};

export type CourseId = keyof PortfolioTexts["courses"];

export type Course = {
  id: CourseId;
  tags: string[];
  links: ExternalLink[];
};

export type ExperienceId = keyof PortfolioTexts["experience"];

export type Experience = {
  id: ExperienceId;
  tags: string[];
  links: ExternalLink[];
};

const github = (repo: string): ExternalLink => ({
  kind: "github",
  href: `https://github.com/${repo}`,
});

const TRAMPLIN_NEWS: ExternalLink = {
  kind: "news",
  href: "https://www.herzen.spb.ru/about/struct-uni/inst/i-it/news/65210/",
};

const PORTFOLIO_CARD_LIMIT = 5;

// Put the projects that best represent the portfolio first.
export const projectCatalog: Project[] = [
  {
    id: "tramplin",
    name: "Tramplin — AI Career Platform",
    tags: ["JavaScript", "Vite", "Python", "FastAPI", "PostgreSQL", "Docker", "GitHub Actions"],
    links: [TRAMPLIN_NEWS, github("NerdySnake6/Tramplin-ai-career-platform")],
    place: 2,
    media: { type: "video", src: "/projects/tramplin.mp4", poster: "/projects/tramplin.webp" },
  },
  {
    id: "weather",
    name: "Weather by Country",
    tags: ["Python", "Docker Compose", "HTML", "JavaScript", "GitHub Actions"],
    links: [github("huksleva/weather-by-country")],
    media: { type: "image", src: "/projects/weather.webp", position: "top center" },
  },
  {
    id: "epidemic",
    name: "Epidemic Spread Simulation",
    tags: ["Python", "NumPy", "Matplotlib"],
    links: [github("huksleva/Coursework_computer_simulation")],
    media: { type: "video", src: "/projects/epidemic.mp4", poster: "/projects/epidemic.webp" },
  },
  {
    id: "tgBot",
    name: "Telegram Bot",
    tags: ["TypeScript", "Cloudflare Workers", "D1 (SQLite)", "Yandex Cloud Functions", "Node.js", "Python", "GitHub Actions"],
    links: [github("huksleva/tg_bot")],
    media: { type: "image", src: "/projects/tg-bot.webp" },
  },
  {
    id: "aqa",
    name: "AQA Intern Challenge",
    tags: ["TypeScript", "Playwright", "Node.js", "Docker Compose", "GitHub Actions"],
    links: [github("huksleva/aqa-intern-challenge")],
    media: { type: "image", src: "/projects/aqa.webp" },
  },
  {
    id: "fractals",
    name: "Fractal Simulator",
    tags: ["Python", "NumPy", "Matplotlib"],
    links: [github("huksleva/Fractals")],
    media: { type: "image", src: "/projects/fractals.webp" },
  },
  {
    id: "solarSystem",
    name: "Solar System Visualization",
    tags: ["Python", "turtle", "tkinter"],
    links: [github("huksleva/SolarSystemPyTurtle")],
    media: { type: "video", src: "/projects/solar_system.mp4", poster: "/projects/solar_system.webp" },
  },
  {
    id: "mp3",
    name: "mp3tag — ID3v2 Tag Editor",
    tags: ["C11", "CMake", "ctest", "GitHub Actions"],
    links: [github("huksleva/C_mp3")],
    media: { type: "image", src: "/projects/mp3.svg" },
  },
  {
    id: "wukong",
    name: "Wukong Benchmark Automation",
    tags: ["C#", ".NET 8", "Win32 API", "P/Invoke", "Tesseract OCR", "GitHub Actions"],
    links: [github("huksleva/wukong-benchmark-automation")],
  },
  {
    id: "linearAlgebra",
    name: "Numerical Linear Algebra",
    tags: ["C++", "STL", "CMake"],
    links: [github("huksleva/computer_simulation")],
  },
  {
    id: "compMath",
    name: "Computational Mathematics",
    tags: ["C#", ".NET", "WinForms"],
    links: [github("huksleva/Computationalmathematics")],
    media: { type: "image", src: "/projects/integrals.png", position: "left center" },
  },
];

export const projects = projectCatalog.slice(0, PORTFOLIO_CARD_LIMIT);

// Display order: the most significant result first.
export const olympiadCatalog: Olympiad[] = [
  {
    id: "itPlanet2026",
    preview: "/olympiads/it-planet-2026.webp",
    tags: ["JavaScript", "Vite", "Python", "FastAPI", "PostgreSQL", "Docker"],
    links: [
      { kind: "certificate", href: "/certificates/it-planet-2026.pdf" },
      TRAMPLIN_NEWS,
      github("NerdySnake6/Tramplin-ai-career-platform"),
    ],
    place: 2,
  },
  {
    id: "yandexInformatics2022",
    preview: "/olympiads/yandex-informatics-2022.webp",
    tags: ["Computer Science"],
    links: [{ kind: "certificate", href: "/certificates/yandex-informatics-2022.pdf" }],
    place: 1,
  },
  {
    id: "ctfCup2026",
    preview: "/olympiads/ctf-cup-2026.webp",
    tags: ["CTF", "InfoSec"],
    links: [{ kind: "certificate", href: "/certificates/ctf-cup-2026.pdf" }],
  },
  {
    id: "neuroContentCup",
    preview: "/olympiads/neurocontent-cup-2026.webp",
    tags: ["AI"],
    links: [{ kind: "certificate", href: "/certificates/neurocontent-cup-2026.pdf" }],
  },
  {
    id: "aiHorizons2026",
    preview: "/olympiads/ai-horizons-2026.webp",
    tags: ["AI Agents", "Python", "FastAPI"],
    links: [{ kind: "certificate", href: "/certificates/ai-horizons-2026.pdf" }],
  },
  {
    id: "aliceHackathon2022",
    preview: "/olympiads/alice-hackathon-2022.webp",
    tags: ["Yandex Alice", "Computer Science"],
    links: [{ kind: "certificate", href: "/certificates/alice-hackathon-2022.pdf" }],
  },
  {
    id: "ntoInfoSec",
    tags: ["CTF", "InfoSec"],
    links: [],
  },
];

export const olympiads = olympiadCatalog.slice(0, PORTFOLIO_CARD_LIMIT);

export const courseCatalog: Course[] = [
  {
    id: "polytechCpp2021",
    tags: ["C", "C++"],
    links: [{ kind: "certificate", href: "/certificates/polytech-c-cpp-2021.pdf" }],
  },
  {
    id: "stepikPython2022",
    tags: ["Python"],
    links: [{ kind: "certificate", href: "/certificates/stepik-python-2022.pdf" }],
  },
];

export const courses = courseCatalog.slice(0, PORTFOLIO_CARD_LIMIT);

export const experienceCatalog: Experience[] = [
  {
    id: "freelance",
    tags: [],
    links: [],
  },
];

export const experience = experienceCatalog.slice(0, PORTFOLIO_CARD_LIMIT);

/** Every entry of each tab; the home page shows the first PORTFOLIO_CARD_LIMIT of them. */
export const catalogs = {
  projects: projectCatalog,
  olympiads: olympiadCatalog,
  courses: courseCatalog,
  experience: experienceCatalog,
};

/** Whether some entries of the tab are left out of the home page and need a page of their own. */
export const hasArchive = (tab: PortfolioTab) => catalogs[tab].length > PORTFOLIO_CARD_LIMIT;

/** Small files the modal shows first: images and video posters. */
export const previewUrls: string[] = projects.flatMap(({ media }) => {
  if (!media) return [];
  return media.type === "video" ? [media.poster] : [media.src];
});
