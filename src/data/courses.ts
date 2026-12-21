import type { ExternalLink } from "@/data/portfolio";
import type { t } from "@/lib/translations";

export type CourseId = keyof (typeof t)["en"]["skills"]["courses"]["items"];

type Course = {
  id: CourseId;
  links: ExternalLink[];
};

export const courses: Course[] = [
  { id: "polytechCpp2021", links: [{ kind: "certificate", href: "/certificates/polytech-c-cpp-2021.pdf" }] },
  { id: "stepikPython2022", links: [{ kind: "certificate", href: "/certificates/stepik-python-2022.pdf" }] },
];
