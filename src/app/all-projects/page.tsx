import type { Metadata } from "next";
import ProjectArchive from "@/components/portfolio/ProjectArchive";

export const metadata: Metadata = {
  title: "Все проекты — Леонид Тоц",
  description: "Полный список проектов Леонида Тоца с описаниями и ссылками на исходный код.",
  alternates: { canonical: "/all-projects" },
};

export default function ProjectsPage() {
  return <ProjectArchive />;
}
