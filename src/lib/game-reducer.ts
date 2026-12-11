import { Board, getWin, isDraw, newBoard, play } from "./game";

export type Scores = { X: number; O: number; draw: number };
export type State = { board: Board; scores: Scores };
export type Action =
  | { type: "move"; index: number }
  | { type: "newGame" }
  | { type: "resetScores" }
  | { type: "hydrate"; scores: Scores };

export const NO_SCORES: Scores = { X: 0, O: 0, draw: 0 };
export const initialState = (): State => ({
  board: newBoard(),
  scores: NO_SCORES,
});

/** Keeps `scores` reference-stable unless a game just ended, so memoized children skip renders. */
export function reducer(state: State, action: Action): State {
  switch (action.type) {
    case "move": {
      const board = play(state.board, action.index);
      if (board === state.board) return state;
      const key = getWin(board)?.player ?? (isDraw(board) ? "draw" : null);
      const scores = key
        ? { ...state.scores, [key]: state.scores[key] + 1 }
        : state.scores;
      return { board, scores };
    }
    case "newGame":
      return { ...state, board: newBoard() };
    case "hydrate":
      return action.scores === state.scores
        ? state
        : { ...state, scores: action.scores };
    case "resetScores":
      return { ...state, scores: NO_SCORES };
  }
}
