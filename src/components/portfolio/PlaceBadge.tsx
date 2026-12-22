import type { PrizePlace } from "@/data/portfolio";

type Props = {
  place: PrizePlace;
  children: React.ReactNode;
};

const MEDAL: Record<PrizePlace, string> = {
  1: "bg-gold",
  2: "bg-silver",
  3: "bg-bronze",
};

/** Award badge in the colour of the medal for the place. */
export default function PlaceBadge({ place, children }: Props) {
  return (
    <span className={`rounded-full px-2.5 py-0.5 text-xs font-medium text-zinc-950 ${MEDAL[place]}`}>
      {children}
    </span>
  );
}
