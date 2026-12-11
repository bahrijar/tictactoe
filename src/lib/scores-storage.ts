import { SCORES_STORAGE_KEY } from "./constants";
import { NO_SCORES, Scores } from "./game-reducer";

const isCount = (n: unknown): n is number =>
  Number.isSafeInteger(n) && (n as number) >= 0;

/** Parses stored JSON; any bad shape or value yields the shared NO_SCORES reference. */
export function parseScores(raw: string | null): Scores {
  try {
    const { X, O, draw } = JSON.parse(raw ?? "null") ?? {};
    return isCount(X) && isCount(O) && isCount(draw)
      ? { X, O, draw }
      : NO_SCORES;
  } catch {
    return NO_SCORES;
  }
}

/** Storage can throw (private mode, quota); scores then just stay in memory. */
export function loadScores(): Scores {
  try {
    return parseScores(localStorage.getItem(SCORES_STORAGE_KEY));
  } catch {
    return NO_SCORES;
  }
}

export function saveScores(scores: Scores) {
  try {
    localStorage.setItem(SCORES_STORAGE_KEY, JSON.stringify(scores));
  } catch {}
}
