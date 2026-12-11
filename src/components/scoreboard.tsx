import { memo, useState } from "react";
import { LABELS, PLAYERS } from "@/lib/constants";
import { Scores } from "@/lib/game-reducer";
import { ConfirmDialog } from "./confirm-dialog";
import { Mark } from "./mark";
import { Button } from "./ui/button";

/** Win/draw tallies plus a confirmed reset. `scores` keeps its reference until a game ends. */
export const Scoreboard = memo(function Scoreboard({
  scores,
  onReset,
}: {
  scores: Scores;
  onReset: () => void;
}) {
  const [confirming, setConfirming] = useState(false);
  const close = () => setConfirming(false);
  return (
    <section
      aria-label="Scores"
      className="flex items-end justify-between gap-4 border-t border-ink/20 pt-4"
    >
      <dl className="flex gap-6">
        {PLAYERS.map((p) => (
          <div key={p}>
            <dt className="flex h-6 items-center">
              <Mark player={p} className="size-5" />
              <span className="sr-only">{p} wins</span>
            </dt>
            <dd className="text-2xl font-bold tabular-nums">{scores[p]}</dd>
          </div>
        ))}
        <div>
          <dt className="h-6 text-sm font-medium leading-6">{LABELS.draws}</dt>
          <dd className="text-2xl font-bold tabular-nums">{scores.draw}</dd>
        </div>
      </dl>
      <Button variant="outline" onClick={() => setConfirming(true)}>
        {LABELS.resetScores}
      </Button>
      <ConfirmDialog
        open={confirming}
        title={LABELS.resetTitle}
        description={LABELS.resetBody}
        confirmLabel={LABELS.reset}
        onConfirm={() => {
          onReset();
          close();
        }}
        onCancel={close}
      />
    </section>
  );
});
