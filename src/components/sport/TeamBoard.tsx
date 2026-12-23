import { useCallback, useState } from "react";
import { sportTeams, type SportTeam } from "@/data/sport";
import { useLang } from "@/contexts/LanguageContext";
import { nextSort, sortDirection, type SortState } from "@/lib/sportSort";
import { sortTeams, type TeamSortColumn } from "@/lib/teamSort";
import { formatTeamYears } from "@/lib/teamYears";
import PlainBoard, { type BoardColumn } from "./PlainBoard";
import TeamModal from "./TeamModal";

export default function TeamBoard() {
  const { tr, lang } = useLang();
  const { caption, columns, present, openCard, items } = tr.sport.teams;
  const [sort, setSort] = useState<SortState<TeamSortColumn> | null>(null);
  const [selected, setSelected] = useState<SportTeam | null>(null);
  const close = useCallback(() => setSelected(null), []);
  const teams = sort ? sortTeams(sportTeams, sort, items, lang) : sportTeams;

  const column = (name: TeamSortColumn, label: string): BoardColumn => ({
    label,
    sort: { direction: sortDirection(sort, name), onSort: () => setSort(nextSort(sort, name)) },
  });

  const rows = teams.map((team) => {
    const { name, sport } = items[team.id];
    const open = team.links && { label: `${openCard}: ${name}`, onOpen: () => setSelected(team) };
    return { name, detail: sport, value: formatTeamYears(team, present), open };
  });

  return (
    <>
      <PlainBoard
        caption={caption}
        columns={{
          name: column("name", columns.team),
          detail: column("sport", columns.sport),
          value: column("year", columns.years),
        }}
        rows={rows}
      />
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
