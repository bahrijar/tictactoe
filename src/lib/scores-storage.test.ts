import { describe, expect, it } from "vitest";
import { NO_SCORES } from "./game-reducer";
import { parseScores } from "./scores-storage";

describe("parseScores", () => {
  it("reads valid scores", () => {
    expect(parseScores('{"X":2,"O":1,"draw":3}')).toEqual({ X: 2, O: 1, draw: 3 });
  });

  it.each([
    ["null input", null],
    ["not JSON", "{oops"],
    ["JSON null", "null"],
    ["a non-object", "5"],
    ["missing key", '{"X":1,"O":1}'],
    ["negative", '{"X":-1,"O":0,"draw":0}'],
    ["fraction", '{"X":1.5,"O":0,"draw":0}'],
    ["string count", '{"X":"1","O":0,"draw":0}'],
  ])("falls back to zero scores for %s", (_, raw) => {
    expect(parseScores(raw)).toBe(NO_SCORES);
  });
});
