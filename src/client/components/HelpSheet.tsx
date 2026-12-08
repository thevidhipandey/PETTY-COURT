import { useEffect } from "react";

export function HelpSheet({
  open,
  dev = false,
  onClose,
}: {
  open: boolean;
  dev?: boolean;
  onClose: () => void;
}) {
  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-[#2A211B]/35 px-2 pb-2"
      role="dialog"
      aria-modal="true"
      aria-label="How scoring works"
      onClick={onClose}
    >
      <div
        className="max-h-[88vh] w-full max-w-[420px] animate-rise overflow-y-auto rounded-[26px] border border-court-line bg-court-card px-4 pb-4 pt-3 shadow-card"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="mx-auto mb-3 h-1.5 w-10 rounded-full bg-court-lineDeep" />

        <div className="flex items-start justify-between">
          <h2 className="font-display text-[20px] font-extrabold leading-none text-court-ink">
            How scoring works
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="grid h-8 w-8 place-items-center rounded-full border border-court-line bg-court-raised text-[16px] font-bold leading-none text-court-mute"
          >
            ×
          </button>
        </div>

        <div className="mt-3 space-y-2.5 text-[12px] font-semibold leading-[1.5] text-court-inkSoft">
          <p>
            <b className="text-court-ink">1. Judge and predict.</b> Pick a
            verdict, then guess what % of players will pick the same one.
          </p>
          <p>
            <b className="text-court-ink">2. Score = 100 − 2 × how far off you
            were.</b>{" "}
            Example: you guess 65% and the real share is 58%. You are 7 points
            off, so 100 − 14 = <b className="text-court-ink">86</b>. A perfect
            guess is 100. Off by 50 or more is 0.
          </p>
          <p>
            <b className="text-court-ink">3. Provisional, then Final.</b> With
            fewer than 5 votes your score is provisional and can still change.
            It locks permanently at 5 votes or when the day ends, whichever
            comes first.
          </p>
          <p>
            <b className="text-court-ink">4. Only final scores count</b> toward
            Game Karma, badges and the leaderboards. Your karma is the sum of
            your final scores.
          </p>
          <p>
            <b className="text-court-ink">Streaks:</b> play on consecutive days
            (goals at 3, 7, 14 and 30). Missing a day resets your streak.
          </p>
          <p>
            Picking the majority verdict gives no bonus. Only prediction
            accuracy is scored, and every vote comes from a real player.
          </p>
        </div>

        {dev && (
          <div className="mt-3 rounded-2xl bg-court-orangeTint px-3 py-2.5">
            <p className="text-[10.5px] font-bold leading-snug text-[#B4521A]">
              Demo tip: open <b>Dev / Preview Controls</b> at the bottom to add
              simulated votes and watch a score freeze on the 5th one.
            </p>
          </div>
        )}

        <button type="button" onClick={onClose} className="btn-ghost mt-3">
          Close
        </button>
      </div>
    </div>
  );
}
