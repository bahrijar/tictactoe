import { Game } from "@/components/game";
import { LABELS } from "@/lib/constants";

export default function Page() {
  return (
    <main className="mx-auto flex min-h-dvh w-full max-w-md flex-col justify-center gap-6 px-4 py-8">
      <h1 className="text-sm font-semibold uppercase tracking-widest text-ink/70">{LABELS.title}</h1>
      <Game />
    </main>
  );
}
