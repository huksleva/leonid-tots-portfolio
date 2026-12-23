import { useCallback, useState } from "react";
import { sportTeams, type SportTeam } from "@/data/sport";
import { useLang } from "@/contexts/LanguageContext";
import { formatTeamYears } from "@/lib/teamYears";
import PlainBoard from "./PlainBoard";
import TeamModal from "./TeamModal";

export default function TeamBoard() {
  const { tr } = useLang();
  const { caption, columns, present, openCard, items } = tr.sport.teams;
  const [selected, setSelected] = useState<SportTeam | null>(null);
  const close = useCallback(() => setSelected(null), []);
  const rows = sportTeams.map((team) => {
    const { name, sport } = items[team.id];
    const open = team.links && { label: `${openCard}: ${name}`, onOpen: () => setSelected(team) };
    return { id: team.id, name, detail: sport, value: formatTeamYears(team, present), open };
  });

  return (
    <>
      <PlainBoard caption={caption} columns={{ name: columns.team, detail: columns.sport, value: columns.years }} rows={rows} />
      {selected?.links && (
        <TeamModal
          title={items[selected.id].name}
          subtitle={`${items[selected.id].sport} · ${formatTeamYears(selected, present)}`}
          links={selected.links}
          onClose={close}
        />
      )}
    </>
  );
}
