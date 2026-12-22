import type { ExternalLink, PrizePlace } from "@/data/portfolio";
import Card from "./Card";
import ExternalLinks from "./ExternalLinks";
import PlaceBadge from "./PlaceBadge";
import TagList from "./TagList";

type Props = {
  name: string;
  meta: string;
  desc: string;
  badge?: string;
  place?: PrizePlace;
  tags: string[];
  links: ExternalLink[];
  onSelect?: () => void;
};

const PLAIN_BADGE =
  "rounded-full border border-zinc-300 px-2.5 py-0.5 text-xs text-zinc-600 dark:border-zinc-700 dark:text-zinc-400";

/** Card for competitions and work experience: title, badge, meta line, text. */
export default function EntryCard({ name, meta, desc, badge, place, tags, links, onSelect }: Props) {
  return (
    <Card onSelect={onSelect}>
      <div className="mb-3 flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between sm:gap-4">
        <div>
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <h3 className="font-semibold text-zinc-900 dark:text-zinc-100">{name}</h3>
            {badge &&
              (place ? (
                <PlaceBadge place={place}>{badge}</PlaceBadge>
              ) : (
                <span className={PLAIN_BADGE}>{badge}</span>
              ))}
          </div>
          <p className="mt-1 font-mono text-xs text-zinc-600 dark:text-zinc-400">{meta}</p>
        </div>
        {links.length > 0 && <ExternalLinks links={links} className="relative z-10 shrink-0" />}
      </div>
      <p className="text-sm leading-relaxed text-zinc-700 dark:text-zinc-400">{desc}</p>
      {tags.length > 0 && <TagList tags={tags} className="mt-4" />}
    </Card>
  );
}
