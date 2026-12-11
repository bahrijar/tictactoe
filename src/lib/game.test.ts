import { describe, expect, it } from "vitest";
import { CellValue, LINES } from "./constants";
import { getWin, isDraw, newBoard, nextPlayer, play } from "./game";
import { initialState, reducer } from "./game-reducer";

const fromString = (s: string): CellValue[] =>
  [...s].map((ch) => (ch === "X" || ch === "O" ? ch : null));

describe("getWin", () => {
  it.each(LINES.map((line) => [line.join(","), line]))("detects line %s", (_, line) => {
    const board = newBoard().map((_c, i) => (line.includes(i) ? "O" : null));
    expect(getWin(board)).toEqual({ player: "O", line });
  });

  it("returns null when nobody has won", () => {
    expect(getWin(newBoard())).toBeNull();
    expect(getWin(fromString("XO.OX...."))).toBeNull();
  });
});

describe("isDraw", () => {
  it("is true for a full board without a winner", () => {
    expect(isDraw(fromString("XOXXOOOXX"))).toBe(true);
  });

  it("is false while moves remain or when someone won", () => {
    expect(isDraw(newBoard())).toBe(false);
    expect(isDraw(fromString("XXXOO.OXO"))).toBe(false);
  });
});

describe("play", () => {
  it("alternates X then O", () => {
    const afterX = play(newBoard(), 4);
    expect(afterX[4]).toBe("X");
    expect(nextPlayer(afterX)).toBe("O");
    expect(play(afterX, 0)[0]).toBe("O");
  });

  it("ignores a taken cell and returns the same board", () => {
    const board = play(newBoard(), 4);
    expect(play(board, 4)).toBe(board);
  });

  it("ignores moves after the game is won", () => {
    const board = fromString("XXXOO....");
    expect(play(board, 8)).toBe(board);
  });

  it("does not mutate the input", () => {
    const board = newBoard();
    play(board, 0);
    expect(board.every((c) => c === null)).toBe(true);
  });
});

describe("reducer", () => {
  const move = (s: ReturnType<typeof initialState>, ...i: number[]) =>
    i.reduce((acc, index) => reducer(acc, { type: "move", index }), s);

  it("keeps the scores reference while the game continues", () => {
    const s0 = initialState();
    expect(move(s0, 0, 3).scores).toBe(s0.scores);
  });

  it("counts a win once and keeps scores across New Game", () => {
    const won = move(initialState(), 0, 3, 1, 4, 2);
    expect(won.scores).toEqual({ X: 1, O: 0, draw: 0 });
    expect(move(won, 8)).toBe(won);
    const next = reducer(won, { type: "newGame" });
    expect(next.scores).toBe(won.scores);
    expect(reducer(next, { type: "resetScores" }).scores).toEqual({ X: 0, O: 0, draw: 0 });
  });

  it("counts a draw", () => {
    const drawn = move(initialState(), 0, 1, 2, 4, 3, 5, 7, 6, 8);
    expect(drawn.scores.draw).toBe(1);
  });
});
