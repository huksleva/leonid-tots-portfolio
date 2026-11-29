"use client";

import type { ExternalLink } from "@/data/portfolio";
import { useLang } from "@/contexts/LanguageContext";

type Props = {
  links: ExternalLink[];
  size?: "sm" | "md";
  className?: string;
};

const BASE = "inline-flex items-center gap-1.5 font-medium transition-colors";

const SIZES = {
  sm: "rounded-md px-3 py-1 text-xs",
  md: "rounded-lg px-4 py-2 text-sm",
} as const;

const OUTLINE =
  "border border-zinc-200 text-zinc-600 hover:border-zinc-400 hover:text-zinc-900 dark:border-zinc-700 dark:text-zinc-400 dark:hover:border-zinc-500 dark:hover:text-zinc-100";

const PRIMARY =
  "bg-zinc-900 text-white hover:bg-zinc-700 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-white";

export default function ExternalLinks({ links, size = "sm", className = "" }: Props) {
  const { tr } = useLang();

  return (
    <div className={`flex flex-wrap gap-2 ${className}`}>
      {links.map(({ kind, href }) => {
        const variant = size === "md" && kind === "github" ? PRIMARY : OUTLINE;
        return (
          <a
            key={href}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => e.stopPropagation()}
            className={`${BASE} ${SIZES[size]} ${variant}`}
          >
            {tr.portfolio.links[kind]} ↗
          </a>
        );
      })}
    </div>
  );
}
