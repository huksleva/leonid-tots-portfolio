import FlapText from "./FlapText";

type Props = {
  caption: string;
  /** The detail column folds into the name on a narrow screen. */
  columns: { name: string; detail?: string; value: string };
  /** A row with `open` can be clicked as a whole. */
  rows: { id: string; name: string; detail?: string; value: string; open?: { label: string; onOpen: () => void } }[];
};

const ROW_STAGGER = 25;

/** A short board without sorting. */
export default function PlainBoard({ caption, columns, rows }: Props) {
  return (
    <table className="sport-board sport-plain">
      <caption className="sr-only">{caption}</caption>
      <thead>
        <tr>
          <th scope="col">{columns.name}</th>
          {columns.detail && (
            <th scope="col" className="sport-wide">
              {columns.detail}
            </th>
          )}
          <th scope="col">{columns.value}</th>
        </tr>
      </thead>
      <tbody>
        {rows.map(({ id, name, detail, value, open }, index) => {
          const delay = index * ROW_STAGGER;
          return (
            <tr key={id} className={open && "sport-row"}>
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
