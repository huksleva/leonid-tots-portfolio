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
    id: "cpp",
    skills: [{ name: "C++" }, { name: "STL" }, { name: "C11" }],
  },
  {
    id: "languages",
    skills: [
      { name: "C#" },
      { name: ".NET 8" },
      { name: "Python" },
      { name: "JavaScript" },
      { name: "TypeScript" },
      { name: "SQL" },
    ],
  },
  {
    id: "backend",
    skills: [
      { name: "FastAPI" },
      { name: "PostgreSQL" },
      { name: "SQLAlchemy" },
      { name: "Alembic" },
      { name: "React", learning: true },
      { name: "Next.js", learning: true },
      { name: "Tailwind CSS", learning: true },
    ],
  },
  {
    id: "tools",
    skills: [
      { name: "CMake" },
      { name: "ctest" },
      { name: "make" },
      { name: "Git" },
      { name: "GitHub Actions" },
      { name: "Docker" },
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
