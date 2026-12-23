import FlapText from "./FlapText";
import SortButton, { type SortDirection } from "./SortButton";

/** Column title; with `sort` it is a button that sorts the board. */
export type BoardColumn = { label: string; sort?: { direction: SortDirection | undefined; onSort: () => void } };

type Props = {
  caption: string;
  /** The detail column folds into the name on a narrow screen. */
  columns: { name: BoardColumn; detail?: BoardColumn; value: BoardColumn };
  /** A row with `open` can be clicked as a whole. */
  rows: { name: string; detail?: string; value: string; open?: { label: string; onOpen: () => void } }[];
};

const ROW_STAGGER = 25;

function ColumnTitle({ label, sort }: BoardColumn) {
  return sort ? <SortButton label={label} {...sort} /> : <span className="sport-plain-title">{label}</span>;
}

/** A short board of names with a value: teams, ranks. */
export default function PlainBoard({ caption, columns, rows }: Props) {
  return (
    <table className="sport-board">
      <caption className="sr-only">{caption}</caption>
      <thead>
        <tr>
          <th scope="col" aria-sort={columns.name.sort?.direction}>
            <ColumnTitle {...columns.name} />
            {/* On a narrow screen this column is folded into the name. */}
            {columns.detail?.sort && (
              <span className="sport-narrow-sort">
                <ColumnTitle {...columns.detail} />
              </span>
            )}
          </th>
          {columns.detail && (
            <th scope="col" className="sport-wide" aria-sort={columns.detail.sort?.direction}>
              <ColumnTitle {...columns.detail} />
            </th>
          )}
          <th scope="col" aria-sort={columns.value.sort?.direction}>
            <ColumnTitle {...columns.value} />
          </th>
        </tr>
      </thead>
      <tbody>
        {rows.map(({ name, detail, value, open }, index) => {
          const delay = index * ROW_STAGGER;
          return (
            // Keyed by position: on sorting the rows stay and flip to new text, like a departure board.
            <tr key={index} className={open && "sport-row"}>
              <td className="sport-tile sport-name">
                {open && <button type="button" className="sport-row-button" aria-label={open.label} onClick={open.onOpen} />}
                <FlapText text={name.toUpperCase()} delay={delay} />
                {detail && (
                  <span className="sport-narrow">
                    <FlapText text={detail.toUpperCase()} delay={delay} />
                  </span>
                )}
              </td>
              {detail && (
                <td className="sport-tile sport-wide">
                  <FlapText text={detail.toUpperCase()} delay={delay} />
                </td>
              )}
              <td className="sport-tile">
                <FlapText text={value.toUpperCase()} delay={delay} />
              </td>
            </tr>
          );
        })}
      </tbody>
    </table>
  );
}
