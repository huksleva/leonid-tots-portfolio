import { sportTeams } from "@/data/sport";
import { useLang } from "@/contexts/LanguageContext";
import { formatTeamYears } from "@/lib/teamYears";
import FlapText from "./FlapText";

const ROW_STAGGER = 25;

export default function TeamBoard() {
  const { tr } = useLang();
  const { caption, columns, present, items } = tr.sport.teams;

  return (
    <table className="sport-board sport-teams">
      <caption className="sr-only">{caption}</caption>
      <thead>
        <tr>
          <th scope="col">{columns.team}</th>
          <th scope="col" className="sport-wide">
            {columns.sport}
          </th>
          <th scope="col">{columns.years}</th>
        </tr>
      </thead>
      <tbody>
        {sportTeams.map(({ id, from, to }, index) => {
          const { name, sport } = items[id];
          const delay = index * ROW_STAGGER;
          return (
            <tr key={id}>
              <td className="sport-tile sport-name">
                <FlapText text={name.toUpperCase()} delay={delay} />
                <span className="sport-narrow">
                  <FlapText text={sport.toUpperCase()} delay={delay} />
                </span>
              </td>
              <td className="sport-tile sport-wide">
                <FlapText text={sport.toUpperCase()} delay={delay} />
              </td>
              <td className="sport-tile">
                <FlapText text={formatTeamYears(from, to, present).toUpperCase()} delay={delay} />
              </td>
            </tr>
          );
        })}
      </tbody>
    </table>
  );
}
