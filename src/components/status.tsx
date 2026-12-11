import { memo } from "react";
import { LABELS, Player } from "@/lib/constants";
import { Mark } from "./mark";

type StatusProps = { turn: Player; winner: Player | null; draw: boolean };

/** Turn, winner or draw, announced politely to screen readers. */
export const Status = memo(function Status({
  turn,
  winner,
  draw,
}: StatusProps) {
  const player = winner ?? turn;
  return (
    <p
      role="status"
      className="flex h-11 items-center gap-2 text-xl font-semibold"
    >
      {draw ? (
        LABELS.draw
      ) : (
        <>
          <Mark player={player} className="size-7" />
          <span className="sr-only">{player}</span>
          {winner ? "wins" : "to play"}
        </>
      )}
    </p>
  );
});
