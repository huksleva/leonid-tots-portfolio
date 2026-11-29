import type { t } from "@/lib/translations";

type PortfolioTexts = (typeof t)["en"]["portfolio"];

export type LinkKind = keyof PortfolioTexts["links"];

export type ExternalLink = {
  kind: LinkKind;
  href: string;
};

export type ProjectId = keyof PortfolioTexts["projects"];

export type Project = {
  id: ProjectId;
  name: string;
  tags: string[];
  links: ExternalLink[];
  featured?: boolean;
  media?: string;
  imagePosition?: string;
};

export type OlympiadId = keyof PortfolioTexts["olympiads"];

export type Olympiad = {
  id: OlympiadId;
  tags: string[];
  links: ExternalLink[];
  prize?: boolean;
};

export const projects: Project[] = [
  {
    id: "tramplin",
    name: "Tramplin — AI Career Platform",
    tags: ["Python", "FastAPI", "PostgreSQL", "SQLAlchemy", "Docker", "CI/CD", "JavaScript", "Vite"],
    links: [
      { kind: "site", href: "https://tramplin.site/" },
      { kind: "news", href: "https://www.herzen.spb.ru/about/struct-uni/inst/i-it/news/65210/" },
      { kind: "github", href: "https://github.com/NerdySnake6/Tramplin-ai-career-platform" },
    ],
    featured: true,
    media: "/projects/tramplin.gif",
  },
  {
    id: "epidemic",
    name: "Epidemic Spread Simulation",
    tags: ["Python", "NumPy", "Matplotlib"],
    links: [{ kind: "github", href: "https://github.com/huksleva/Coursework_computer_simulation" }],
    media: "/projects/epidemic.gif",
  },
  {
    id: "solarSystem",
    name: "Solar System Visualization",
    tags: ["Python", "turtle", "pywin32"],
    links: [{ kind: "github", href: "https://github.com/huksleva/SolarSystemPyTurtle" }],
    media: "/projects/solar_system.gif",
  },
  {
    id: "mp3",
    name: "MP3 Metadata Editor",
    tags: ["C", "CMake", "ID3v2"],
    links: [{ kind: "github", href: "https://github.com/huksleva/C_mp3" }],
    media: "/projects/mp3.svg",
  },
  {
    id: "compMath",
    name: "Computational Mathematics",
    tags: ["C#", ".NET"],
    links: [{ kind: "github", href: "https://github.com/huksleva/Computationalmathematics" }],
    media: "/projects/integrals.png",
    imagePosition: "left center",
  },
  {
    id: "fractals",
    name: "Fractal Simulator",
    tags: ["Python"],
    links: [{ kind: "github", href: "https://github.com/huksleva/Fractals" }],
    media: "/projects/fractals.png",
  },
];

export const olympiads: Olympiad[] = [
  {
    id: "ctfCup2026",
    tags: ["CTF", "InfoSec"],
    links: [{ kind: "certificate", href: "/certificates/ctf-cup-2026.pdf" }],
  },
  {
    id: "ifElse2026",
    tags: ["Python", "FastAPI", "PostgreSQL", "Docker"],
    links: [
      { kind: "news", href: "https://www.herzen.spb.ru/about/struct-uni/inst/i-it/news/65210/" },
      { kind: "github", href: "https://github.com/NerdySnake6/Tramplin-ai-career-platform" },
    ],
    prize: true,
  },
];
