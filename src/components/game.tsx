"use client";

import { LABELS } from "@/lib/constants";
import { useGame } from "@/hooks/use-game";
import { Board } from "./board";
import { Scoreboard } from "./scoreboard";
import { Status } from "./status";
import { Button } from "./ui/button";

/** Client entry: wires useGame to the memoized presentational parts. */
export function Game() {
  const { board, scores, win, draw, turn, move, newGame, resetScores } = useGame();
  return (
    <>
      <div className="flex items-center justify-between gap-4">
        <Status turn={turn} winner={win?.player ?? null} draw={draw} />
        <Button onClick={newGame}>{LABELS.newGame}</Button>
      </div>
      <Board board={board} winLine={win?.line} locked={!!win || draw} onPlay={move} />
      <Scoreboard scores={scores} onReset={resetScores} />
    </>
  );
}
