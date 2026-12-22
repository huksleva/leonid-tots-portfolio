import { sportTeams } from "@/data/sport";
import { useLang } from "@/contexts/LanguageContext";
import { formatTeamYears } from "@/lib/teamYears";
import PlainBoard from "./PlainBoard";

export default function TeamBoard() {
  const { tr } = useLang();
  const { caption, columns, present, items } = tr.sport.teams;
  const rows = sportTeams.map((team) => {
    const { name, sport } = items[team.id];
    return { id: team.id, name, detail: sport, value: formatTeamYears(team, present) };
  });

  return <PlainBoard caption={caption} columns={{ name: columns.team, detail: columns.sport, value: columns.years }} rows={rows} />;
}
