import type { t } from "@/lib/translations";

type SkillsTexts = (typeof t)["en"]["skills"];

type SkillGroupId = keyof SkillsTexts["groups"];
type SkillNameKey = keyof SkillsTexts["names"];

type SkillBase = {
  learning?: boolean;
  /** Hands-on experience in months, shown next to the name. */
  months?: number;
};

/** A technology name (not translated) or a key of a translated name. */
export type Skill = SkillBase & ({ name: string } | { nameKey: SkillNameKey });

type SkillGroup = {
  id: SkillGroupId;
  skills: Skill[];
};

export const skillGroups: SkillGroup[] = [
  {
    id: "python",
    skills: [
      { name: "Python" },
      { name: "FastAPI" },
      { name: "SQLAlchemy" },
      { name: "Alembic" },
      { name: "NumPy" },
      { name: "Matplotlib" },
    ],
  },
  {
    id: "languages",
    skills: [
      { name: "C++" },
      { name: "C11" },
      { name: "C#" },
      { name: ".NET 8" },
      { name: "JavaScript" },
      { name: "TypeScript" },
      { name: "SQL" },
    ],
  },
  {
    id: "backend",
    skills: [
      { name: "PostgreSQL" },
      { name: "REST API" },
      { name: "JWT" },
      { name: "nginx" },
      { name: "React", learning: true },
      { name: "Next.js", learning: true },
      { name: "Tailwind CSS", learning: true },
    ],
  },
  {
    id: "tools",
    skills: [
      { name: "Git" },
      { name: "Docker" },
      { name: "Docker Compose" },
      { name: "GitHub Actions" },
      { name: "CMake" },
      { name: "ctest" },
      { name: "make" },
      { name: "Yandex Cloud" },
      { name: "Google Cloud" },
      { name: "Cloudflare Workers" },
      { name: "Playwright" },
    ],
  },
  {
    id: "systems",
    skills: [
      { name: "Linux" },
      { name: "Win32 API" },
      { nameKey: "algorithms" },
      { nameKey: "numericalMethods" },
    ],
  },
  {
    id: "ai",
    skills: [
      { name: "ChatGPT / Codex", months: 18 },
      { name: "Claude", months: 18 },
      { name: "DeepSeek", months: 18 },
      { name: "Qwen", months: 18 },
      { name: "Gemini", months: 12 },
      { name: "Cursor", months: 2 },
      { name: "GitHub Copilot" },
    ],
  },
];
