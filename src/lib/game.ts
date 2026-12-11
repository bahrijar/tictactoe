import { CellValue, LINES, Player, SIZE } from "./constants";

export type Board = readonly CellValue[];
export type Win = { player: Player; line: readonly number[] };

export const newBoard = (): Board => Array(SIZE * SIZE).fill(null);

export function getWin(board: Board): Win | null {
  for (const line of LINES) {
    const [a, b, c] = line;
    const player = board[a];
    if (player && player === board[b] && player === board[c])
      return { player, line };
  }
  return null;
}

export const isDraw = (board: Board) => !getWin(board) && board.every(Boolean);

export const nextPlayer = (board: Board): Player =>
  board.filter(Boolean).length % 2 === 0 ? "X" : "O";

/** Returns the same board reference when the move is illegal, so callers can detect a no-op. */
export function play(board: Board, index: number): Board {
  if (board[index] !== null || getWin(board)) return board;
  return board.map((cell, i) => (i === index ? nextPlayer(board) : cell));
}
