import { sportRanks } from "@/data/sport";
import { useLang } from "@/contexts/LanguageContext";
import PhotoCard from "./PhotoCard";
import PlainBoard from "./PlainBoard";

export default function RankBoard() {
  const { tr } = useLang();
  const { caption, columns, badge, items } = tr.sport.ranks;
  const rows = sportRanks.map(({ id }) => ({ id, name: items[id].sport, value: items[id].rank }));

  return (
    <>
      <PlainBoard caption={caption} columns={{ name: columns.sport, value: columns.rank }} rows={rows} />
      <ul className="sport-badges">
        {sportRanks.map(({ id, image }) => {
          if (!image) return null;
          const { sport, rank } = items[id];
          return (
            <PhotoCard
              key={id}
              image={{ src: image, alt: `${badge}: ${rank}`, width: 800, height: 800 }}
              title={rank}
              detail={sport}
              delay={0}
            />
          );
        })}
      </ul>
    </>
  );
}
