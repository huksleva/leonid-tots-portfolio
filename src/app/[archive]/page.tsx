import type { Metadata } from "next";
import { notFound } from "next/navigation";
import CourseArchive from "@/components/portfolio/CourseArchive";
import ExperienceArchive from "@/components/portfolio/ExperienceArchive";
import OlympiadArchive from "@/components/portfolio/OlympiadArchive";
import ProjectArchive from "@/components/portfolio/ProjectArchive";
import { hasArchive } from "@/data/portfolio";
import { archiveSlug, PORTFOLIO_TABS, tabFromSlug } from "@/lib/archive";

type Props = { params: Promise<{ archive: string }> };

const ARCHIVES = {
  projects: {
    Archive: ProjectArchive,
    title: "Все проекты — Леонид Тоц",
    description: "Полный список проектов Леонида Тоца с описаниями и ссылками на исходный код.",
  },
  olympiads: {
    Archive: OlympiadArchive,
    title: "Все олимпиады — Леонид Тоц",
    description: "Все олимпиады, хакатоны и соревнования Леонида Тоца с результатами и сертификатами.",
  },
  courses: {
    Archive: CourseArchive,
    title: "Все курсы — Леонид Тоц",
    description: "Все курсы Леонида Тоца с результатами и сертификатами.",
  },
  experience: {
    Archive: ExperienceArchive,
    title: "Весь опыт работы — Леонид Тоц",
    description: "Полный список мест работы и заказов Леонида Тоца.",
  },
};

// Only the pages listed below exist; any other address is a 404.
export const dynamicParams = false;

/** A tab gets its page as soon as it has more entries than the home page shows. */
export function generateStaticParams() {
  return PORTFOLIO_TABS.filter(hasArchive).map((tab) => ({ archive: archiveSlug(tab) }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { archive } = await params;
  const tab = tabFromSlug(archive);
  if (!tab) return {};
  const { title, description } = ARCHIVES[tab];
  return { title, description, alternates: { canonical: `/${archive}` } };
}

export default async function Page({ params }: Props) {
  const tab = tabFromSlug((await params).archive);
  if (!tab) notFound();
  const { Archive } = ARCHIVES[tab];
  return <Archive />;
}
