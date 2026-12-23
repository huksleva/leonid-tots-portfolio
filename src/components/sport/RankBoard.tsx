import { useCallback, useState } from "react";
import { sportRanks, type SportRankId } from "@/data/sport";
import { useLang } from "@/contexts/LanguageContext";
import PlainBoard from "./PlainBoard";
import ScanModal from "./ScanModal";

export default function RankBoard() {
  const { tr } = useLang();
  const { caption, columns, badge, items } = tr.sport.ranks;
  const [selected, setSelected] = useState<{ id: SportRankId; image: string } | null>(null);
  const close = useCallback(() => setSelected(null), []);
  const rows = sportRanks.map(({ id, image }) => {
    const { sport, rank } = items[id];
    const open = image ? { label: `${badge}: ${sport}, ${rank}`, onOpen: () => setSelected({ id, image }) } : undefined;
    return { name: sport, value: rank, open };
  });

  return (
    <>
      <PlainBoard caption={caption} columns={{ name: { label: columns.sport }, value: { label: columns.rank } }} rows={rows} />
      {selected && (
        <ScanModal
          title={items[selected.id].sport}
          subtitle={`${badge}: ${items[selected.id].rank}`}
          images={[selected.image]}
          onClose={close}
        />
      )}
    </>
  );
}
