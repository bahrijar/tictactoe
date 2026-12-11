export type Player = "X" | "O";
export type CellValue = Player | null;

export const SIZE = 3;

export const SCORES_STORAGE_KEY = "tictactoe:scores";

export const PLAYERS: readonly Player[] = ["X", "O"];

export const LINES: readonly (readonly number[])[] = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
];

export const LABELS = {
  title: "Tic-Tac-Toe",
  newGame: "New game",
  resetScores: "Reset scores",
  resetTitle: "Reset all scores?",
  resetBody: "X, O and draw counts go back to 0.",
  reset: "Reset",
  cancel: "Cancel",
  draw: "Draw",
  draws: "Draws",
  empty: "empty",
} as const;
