import type { Metadata } from "next";
import SportPage from "@/components/sport/SportPage";

export const metadata: Metadata = {
  title: "Спорт — Леонид Тоц",
  description: "Спортивные достижения Леонида Тоца: соревнования, места и грамоты.",
  alternates: { canonical: "/sport" },
};

export default function Page() {
  return <SportPage />;
}
