"use client";

import { useCallback, useEffect, useMemo, useReducer, useRef } from "react";
import { getWin, isDraw, nextPlayer } from "@/lib/game";
import { initialState, reducer } from "@/lib/game-reducer";
import { loadScores, saveScores } from "@/lib/scores-storage";

/** Game state. Only board and scores are stored; winner, draw and turn are derived and memoized. */
export function useGame() {
  const [{ board, scores }, dispatch] = useReducer(
    reducer,
    undefined,
    initialState,
  );
  // Last scores written: skips the pre-hydration write (initial scores are never saved).
  const synced = useRef(scores);

  const win = useMemo(() => getWin(board), [board]);
  const draw = useMemo(() => isDraw(board), [board]);
  const turn = useMemo(() => nextPlayer(board), [board]);

  useEffect(() => {
    // Leave `synced` alone: the save effect must not mistake the initial zeros for new data.
    dispatch({ type: "hydrate", scores: loadScores() });
  }, []);

  useEffect(() => {
    if (scores === synced.current) return;
    synced.current = scores;
    saveScores(scores);
  }, [scores]);

  const move = useCallback(
    (index: number) => dispatch({ type: "move", index }),
    [],
  );
  const newGame = useCallback(() => dispatch({ type: "newGame" }), []);
  const resetScores = useCallback(() => dispatch({ type: "resetScores" }), []);

  return { board, scores, win, draw, turn, move, newGame, resetScores };
}
