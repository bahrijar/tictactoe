import { memo } from "react";
import { CellValue, LABELS, SIZE } from "@/lib/constants";
import { cn } from "@/lib/utils";
import { Mark } from "./mark";

type CellProps = {
  index: number;
  value: CellValue;
  locked: boolean;
  highlight: boolean;
  onPlay: (index: number) => void;
};

/** One square: a real button. Uses aria-disabled (not disabled) when locked so it keeps focus. */
export const Cell = memo(function Cell({
  index,
  value,
  locked,
  highlight,
  onPlay,
}: CellProps) {
  const row = Math.floor(index / SIZE) + 1;
  const col = (index % SIZE) + 1;
  return (
    <button
      type="button"
      aria-label={`Row ${row}, column ${col}, ${value ?? LABELS.empty}`}
      aria-disabled={locked || value !== null}
      onClick={() => onPlay(index)}
      className={cn(
        "grid aspect-square min-h-11 place-items-center rounded-md border border-ink/25 bg-paper transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink",
        !locked && !value && "hover:bg-ink/5",
        highlight && "border-ink bg-ink/10",
      )}
    >
      {value && <Mark player={value} />}
    </button>
  );
});
