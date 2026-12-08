import { LOCK_THRESHOLD } from "../game/engine";
import { VERDICT_STYLE } from "../game/types";
import type { ScoredSubmission } from "../game/types";
import { CallBurst, VerdictRibbon } from "./art/Doodles";
import { CheckIcon, ClockIcon } from "./art/icons";

function callLabel(score: number): string {
  if (score >= 92) return "PERFECT CALL!";
  if (score >= 55) return "GOOD CALL!";
  if (score >= 25) return "NOT BAD";
  return "OUCH!";
}

export function ResultsCard({ score }: { score: ScoredSubmission }) {
  const style = VERDICT_STYLE[score.verdict];
  const offBy = Math.abs(score.pred - score.actual);

  return (
    <section className="card animate-fade relative px-4 pb-4 pt-5">
      <VerdictRibbon className="absolute -top-[24px] right-0 w-[110px]" />

      <p className="pr-[100px] text-[12px] font-bold leading-snug text-court-mute">
        Your locked answer:{" "}
        <span className="font-extrabold" style={{ color: style.text }}>
          {score.verdict}
        </span>{" "}
        at {score.pred}%
      </p>

      <div className="mt-1 flex items-end gap-2 pr-[94px]">
        <span className="font-display text-[54px] font-extrabold leading-[0.9] tracking-[-1px] text-court-ink">
          {score.score}
        </span>
        <span className="mb-1.5 font-display text-[20px] font-extrabold text-[#B9ADA2]">
          / 100
        </span>
      </div>

      <p className="mt-2.5 max-w-[206px] text-[12.5px] font-semibold leading-[1.5] text-court-inkSoft">
        You predicted {score.pred}%. {score.fin ? "At lock-in, " : "Right now, "}
        <b className="text-court-ink">{score.actual}%</b> picked{" "}
        <b className="text-court-ink">{score.verdict}</b> (off by {offBy}{" "}
        points).{" "}
        {score.major ? "You match the majority." : "You are in the minority."}
      </p>
      <CallBurst
        label={callLabel(score.score)}
        className="absolute right-0 top-[80px] w-[84px]"
      />

      <div className="mt-3 flex items-center gap-2 rounded-full border-[1.5px] border-[#F3C5A8] bg-court-orangeSoft px-3 py-2">
        {score.fin ? (
          <CheckIcon className="h-3.5 w-3.5 shrink-0 text-[#B4521A]" />
        ) : (
          <ClockIcon className="h-3.5 w-3.5 shrink-0 text-[#B4521A]" />
        )}
        <p className="text-[10.5px] font-extrabold leading-snug text-[#B4521A]">
          {score.fin
            ? `Final score, locked in ${
                score.why === "votes" ? `at ${LOCK_THRESHOLD} votes` : "at day end"
              }. It now counts toward Game Karma and the leaderboards.`
            : `Provisional score (${score.total}/${LOCK_THRESHOLD} votes) — locks in at ${LOCK_THRESHOLD} votes or day end.`}
        </p>
      </div>
    </section>
  );
}
