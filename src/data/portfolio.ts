import type { t } from "@/lib/translations";

type PortfolioTexts = (typeof t)["en"]["portfolio"];

export type LinkKind = keyof PortfolioTexts["links"];

export type ExternalLink = {
  kind: LinkKind;
  href: string;
};

export type ProjectId = keyof PortfolioTexts["projects"];

export type ProjectMedia =
  | { type: "image"; src: string; position?: string }
  | { type: "video"; src: string; poster: string };

export type Project = {
  id: ProjectId;
  name: string;
  tags: string[];
  links: ExternalLink[];
  featured?: boolean;
  media?: ProjectMedia;
};

export type OlympiadId = keyof PortfolioTexts["olympiads"];

export type Olympiad = {
  id: OlympiadId;
  tags: string[];
  links: ExternalLink[];
  prize?: boolean;
};

// Display order: the most significant project first.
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
    media: { type: "video", src: "/projects/tramplin.mp4", poster: "/projects/tramplin.webp" },
  },
  {
    id: "epidemic",
    name: "Epidemic Spread Simulation",
    tags: ["Python", "NumPy", "Matplotlib"],
    links: [{ kind: "github", href: "https://github.com/huksleva/Coursework_computer_simulation" }],
    media: { type: "video", src: "/projects/epidemic.mp4", poster: "/projects/epidemic.webp" },
  },
  {
    id: "solarSystem",
    name: "Solar System Visualization",
    tags: ["Python", "turtle", "pywin32"],
    links: [{ kind: "github", href: "https://github.com/huksleva/SolarSystemPyTurtle" }],
    media: { type: "video", src: "/projects/solar_system.mp4", poster: "/projects/solar_system.webp" },
  },
  {
    id: "mp3",
    name: "MP3 Metadata Editor",
    tags: ["C", "CMake", "ID3v2"],
    links: [{ kind: "github", href: "https://github.com/huksleva/C_mp3" }],
    media: { type: "image", src: "/projects/mp3.svg" },
  },
  {
    id: "compMath",
    name: "Computational Mathematics",
    tags: ["C#", ".NET"],
    links: [{ kind: "github", href: "https://github.com/huksleva/Computationalmathematics" }],
    media: { type: "image", src: "/projects/integrals.png", position: "left center" },
  },
  {
    id: "fractals",
    name: "Fractal Simulator",
    tags: ["Python"],
    links: [{ kind: "github", href: "https://github.com/huksleva/Fractals" }],
    media: { type: "image", src: "/projects/fractals.webp" },
  },
];

// Display order: the most significant result first.
export const olympiads: Olympiad[] = [
  {
    id: "ifElse2026",
    tags: ["Python", "FastAPI", "PostgreSQL", "Docker"],
    links: [
      { kind: "news", href: "https://www.herzen.spb.ru/about/struct-uni/inst/i-it/news/65210/" },
      { kind: "github", href: "https://github.com/NerdySnake6/Tramplin-ai-career-platform" },
    ],
    prize: true,
  },
  {
    id: "ctfCup2026",
    tags: ["CTF", "InfoSec"],
    links: [{ kind: "certificate", href: "/certificates/ctf-cup-2026.pdf" }],
  },
];

/** Small files the modal shows first: images and video posters. */
export const previewUrls: string[] = projects.flatMap(({ media }) => {
  if (!media) return [];
  return media.type === "video" ? [media.poster] : [media.src];
});
