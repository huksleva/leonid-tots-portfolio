import { sportCups, type SportCup } from "@/data/sport";
import { useLang } from "@/contexts/LanguageContext";
import PhotoCard from "./PhotoCard";

const CARD_STAGGER = 100;

export default function CupGallery() {
  const { tr } = useLang();
  const { season: seasonLabel, events, items } = tr.sport.cups;

  const heading = (cup: SportCup): { title: string; subtitle?: string } => {
    if ("event" in cup) {
      const { name, date } = events[cup.event];
      return { title: name, subtitle: date };
    }
    const title = tr.sport.teams.items[cup.team].name;
    return cup.season ? { title, subtitle: `${seasonLabel} ${cup.season.from}–${cup.season.to}` } : { title };
  };

  return (
    <ul className="sport-cups">
      {sportCups.map((cup, index) => {
        const { detail, alt } = items[cup.id];
        return (
          <PhotoCard
            key={cup.id}
            image={{ src: cup.image, alt, width: 1200, height: 1500 }}
            {...heading(cup)}
            detail={detail}
            delay={index * CARD_STAGGER}
          />
        );
      })}
    </ul>
  );
}
