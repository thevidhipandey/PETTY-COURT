import { useState } from "react";
import type { GameApi } from "../hooks/useGame";
import { ChevronIcon } from "./art/icons";

export function DevControls({ game }: { game: GameApi }) {
  const [open, setOpen] = useState(false);
  const [note, setNote] = useState<string | null>(null);

  const flash = (message: string) => {
    setNote(message);
    window.setTimeout(() => setNote((current) => (current === message ? null : current)), 2600);
  };

  return (
    <div className="mt-4 rounded-2xl border border-dashed border-court-lineDeep bg-[#F7F1E9]">
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-expanded={open}
        className="flex w-full items-center justify-between px-3.5 py-2.5"
      >
        <span className="text-[9.5px] font-extrabold uppercase tracking-[0.1em] text-court-mute">
          Dev / Preview Controls
        </span>
        <ChevronIcon
          className={`h-3.5 w-3.5 text-court-mute transition-transform ${
            open ? "rotate-90" : ""
          }`}
        />
      </button>

      {open && (
        <div className="space-y-1.5 px-3 pb-3">
          <button
            type="button"
            className="btn-ghost"
            onClick={() => {
              game.simulate();
              flash("One simulated vote added. Watch the bars move.");
            }}
          >
            Simulate another player voting
          </button>
          <button
            type="button"
            className="btn-ghost"
            onClick={() => {
              game.simulate(game.today);
              flash("+1 vote on today’s dilemma.");
            }}
          >
            + sim vote on today’s dilemma
          </button>
          <button
            type="button"
            className="btn-ghost"
            onClick={() => {
              game.nextDay();
              flash("Skipped to tomorrow. Yesterday’s score is now final.");
            }}
          >
            Skip to tomorrow’s dilemma
          </button>
          <button
            type="button"
            className="btn-ghost"
            onClick={() => {
              game.reset();
              flash("Preview data cleared.");
            }}
          >
            Reset all preview data
          </button>

          <p
            className="pt-1 text-[9.5px] font-semibold leading-snug text-court-mute"
            aria-live="polite"
          >
            {note ??
              "Preview votes live on this device. A score freezes the moment the 5th vote lands."}
          </p>
        </div>
      )}
    </div>
  );
}
