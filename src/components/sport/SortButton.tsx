export type SortDirection = "ascending" | "descending";

type Props = {
  label: string;
  /** Undefined while the board is sorted by another column or not at all. */
  direction: SortDirection | undefined;
  onSort: () => void;
};

const ARROWS = { ascending: "↑", descending: "↓" };

/** Column header that sorts a board. */
export default function SortButton({ label, direction, onSort }: Props) {
  return (
    <button type="button" className="sport-sort" data-active={direction !== undefined} onClick={onSort}>
      {label}
      <span aria-hidden="true">{direction ? ARROWS[direction] : "↕"}</span>
    </button>
  );
}
