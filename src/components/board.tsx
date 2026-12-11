import { memo } from "react";
import { SIZE } from "@/lib/constants";
import { Board as BoardState } from "@/lib/game";
import { Cell } from "./cell";

const GRID = { gridTemplateColumns: `repeat(${SIZE}, minmax(0, 1fr))` };

type BoardProps = {
  board: BoardState;
  winLine: readonly number[] | undefined;
  locked: boolean;
  onPlay: (index: number) => void;
};

/** 3x3 grid. winLine is a stable reference from LINES. @example <Board board={b} winLine={w?.line} locked={over} onPlay={move} /> */
export const Board = memo(function Board({
  board,
  winLine,
  locked,
  onPlay,
}: BoardProps) {
  return (
    <div role="group" aria-label="Board" className="grid gap-2" style={GRID}>
      {board.map((value, i) => (
        <Cell
          key={i}
          index={i}
          value={value}
          locked={locked}
          highlight={!!winLine?.includes(i)}
          onPlay={onPlay}
        />
      ))}
    </div>
  );
});
