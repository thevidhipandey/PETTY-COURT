import { useEffect, useState } from "react";
import { dist, pct, LOCK_THRESHOLD } from "../game/engine";
import { VERDICT_STYLE, VERDICTS } from "../game/types";
import type { GameState, Verdict } from "../game/types";
import { ChartIcon } from "./art/icons";

export function CommunityBars({
  state,
  day,
  mine,
}: {
  state: GameState;
  day: number;
  mine: Verdict;
}) {
  const { v, t } = dist(state, day);
  const [grown, setGrown] = useState(false);

  useEffect(() => {
    const frame = requestAnimationFrame(() => setGrown(true));
    return () => cancelAnimationFrame(frame);
  }, []);

  return (
    <section className="card px-4 pb-3.5 pt-3.5">
      <div className="flex items-center justify-between gap-2">
        <h3 className="font-display text-[17px] font-extrabold text-court-ink">
          Community results
        </h3>
        {t < 30 && (
          <span className="inline-flex items-center gap-1 rounded-full bg-[#FBE0DC] px-2 py-1 text-[8.5px] font-extrabold text-[#C2614F]">
            <ChartIcon className="h-2.5 w-2.5" />
            Early results: only {t} vote{t === 1 ? "" : "s"}
          </span>
        )}
      </div>

      <div className="mt-1.5">
        {VERDICTS.map((verdict) => {
          const share = pct(state, day, verdict);
          const style = VERDICT_STYLE[verdict];
          return (
            <div
              key={verdict}
              className="flex items-center gap-2 border-b border-court-line/80 py-[9px] last:border-0"
            >
              <span
                className="w-[40px] shrink-0 font-display text-[14.5px] font-extrabold"
                style={{ color: style.text }}
              >
                {verdict}
              </span>
              <div className="h-[18px] flex-1 overflow-hidden rounded-full bg-[#E6DCD1]">
                <div
                  className="h-full rounded-full transition-[width] duration-700 ease-out"
                  style={{ width: `${grown ? share : 0}%`, background: style.bar }}
                />
              </div>
              <span
                className="w-[74px] shrink-0 text-right text-[11.5px] font-extrabold"
                style={{ color: style.bar }}
              >
                {share}% · {v[verdict]}
                {mine === verdict ? " ★" : ""}
              </span>
            </div>
          );
        })}
      </div>

      <p className="mt-2.5 text-[10.5px] font-semibold leading-snug text-court-mute">
        The bars keep updating as more people vote. Your score is frozen once{" "}
        {LOCK_THRESHOLD} votes are in or the day ends.
      </p>
      {t < 30 && (
        <p className="mt-1.5 text-[10.5px] font-semibold leading-snug text-court-mute/80">
          Every number here comes from real submissions, nothing is seeded.
        </p>
      )}
    </section>
  );
}
