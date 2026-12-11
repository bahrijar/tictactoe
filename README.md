# Tic-Tac-Toe

Two players, one 3x3 board. Teal X and vermilion O take turns; the game announces the winner (and highlights the line) or a draw. A scoreboard keeps X wins, O wins and draws across games.

Built with Next.js (App Router), React 19, TypeScript, Tailwind CSS v4 and a shadcn-style Button.

## Run

```bash
npm install
npm run dev      # http://localhost:3000
```

## Checks

```bash
npm test         # Vitest unit tests for src/lib
npm run typecheck
npm run lint
```

## Structure

- `src/lib/` pure logic: `game.ts` (winner, draw, move), `game-reducer.ts` (board + scores), `constants.ts`
- `src/hooks/use-game.ts` wires the reducer; winner, draw and turn are derived and memoized
- `src/components/` small memoized parts (`Board`, `Cell`, `Mark`, `Status`, `Scoreboard`)

## Deploy

Import the repo in Vercel; the Next.js preset needs no configuration. Use `vercel --prod` for the production URL. No environment variables.
