import { memo } from "react";
import { Player } from "@/lib/constants";
import { cn } from "@/lib/utils";

/** Brush-stroke X or O. Memoized: props are primitives. @example <Mark player="X" /> */
export const Mark = memo(function Mark({
  player,
  className,
}: {
  player: Player;
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      stroke="currentColor"
      strokeWidth={6}
      strokeLinecap="round"
      aria-hidden
      className={cn(
        "size-3/5",
        player === "X" ? "text-x" : "text-o",
        className,
      )}
    >
      {player === "X" ? (
        <>
          <path pathLength={1} className="draw" d="M10 10 38 38" />
          <path
            pathLength={1}
            className="draw [animation-delay:90ms]"
            d="M38 10 10 38"
          />
        </>
      ) : (
        <circle pathLength={1} className="draw" cx="24" cy="24" r="15" />
      )}
    </svg>
  );
});
