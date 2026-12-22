import { sportRanks } from "@/data/sport";
import { useLang } from "@/contexts/LanguageContext";
import PlainBoard from "./PlainBoard";

export default function RankBoard() {
  const { tr } = useLang();
  const { caption, columns, items } = tr.sport.ranks;
  const rows = sportRanks.map((id) => ({ id, name: items[id].sport, value: items[id].rank }));

  return <PlainBoard caption={caption} columns={{ name: columns.sport, value: columns.rank }} rows={rows} />;
}
