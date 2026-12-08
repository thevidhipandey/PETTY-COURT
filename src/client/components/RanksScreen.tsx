import type { GameApi } from "../hooks/useGame";
import { VERDICT_STYLE } from "../game/types";
import { MascotBadge } from "./art/JudgeSnoo";
import { FlameIcon, TrophyIcon } from "./art/icons";

function Crown({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 20 14" className={className} fill="#E0A21C" aria-hidden="true">
      <path d="M1 2l4 4 5-5 5 5 4-4-1.6 10H2.6z" />
    </svg>
  );
}

function YourRow({
  chip,
  chipColor,
  pts,
  label,
  provisional,
}: {
  chip?: string;
  chipColor?: string;
  pts: number;
  label: string;
  provisional?: boolean;
}) {
  return (
    <div className="flex items-center gap-2.5 py-2.5">
      <div className="relative w-6 shrink-0 text-center">
        <Crown className="absolute -top-[13px] left-1/2 h-3.5 w-4 -translate-x-1/2" />
        <span className="mx-auto grid h-6 w-6 place-items-center rounded-full bg-[#F0C368] text-[10.5px] font-extrabold text-[#3A302A]">
          1
        </span>
      </div>

      <div
        className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-court-orangeSoft"
        aria-hidden="true"
      >
        <svg
          viewBox="0 0 24 24"
          className="h-[18px] w-[18px] text-[#B4521A]"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.7"
        >
          <path d="M12 4.5v15M7.5 19.5h9M5 7.5h14" strokeLinecap="round" />
          <path d="M5 7.5 2.8 12.4h4.4zM19 7.5l-2.2 4.9h4.4z" strokeLinejoin="round" />
        </svg>
      </div>

      <div className="min-w-0 flex-1">
        <p className="truncate text-[12px] font-extrabold text-court-orangeDeep">
          u/You
        </p>
        <div className="mt-0.5 flex items-center gap-1.5">
          {chip && (
            <span
              className="rounded-full bg-[#F3E7DA] px-1.5 py-[1px] text-[9px] font-extrabold"
              style={{ color: chipColor }}
            >
              {chip}
            </span>
          )}
          {provisional && (
            <span className="text-[8.5px] font-bold text-court-mute">
              provisional
            </span>
          )}
        </div>
      </div>

      <p className="flex shrink-0 items-center gap-1 text-[11px] font-extrabold text-court-ink">
        {pts.toLocaleString()} {label}
        <FlameIcon className="h-3 w-3 text-court-orange" />
      </p>
    </div>
  );
}

export function RanksScreen({ game }: { game: GameApi }) {
  const verdictStyle = game.sub ? VERDICT_STYLE[game.sub.verdict] : null;

  return (
    <div className="space-y-3">
      <div className="relative rounded-[18px] bg-court-brown px-4 py-3 text-center shadow-soft">
        <div className="flex items-center justify-center gap-2">
          <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-white/20">
            <svg
              viewBox="0 0 24 24"
              className="h-4 w-4 text-white"
              fill="currentColor"
              aria-hidden="true"
            >
              <g transform="rotate(45 12 12)">
                <rect x="8" y="2.2" width="8" height="7" rx="1.6" />
                <rect x="10.9" y="9.2" width="2.2" height="10.4" rx="1.1" />
              </g>
            </svg>
          </span>
          <p className="font-display text-[13px] font-extrabold italic leading-snug text-white">
            “A verdict a day keeps the drama away.”
          </p>
        </div>
        <span className="absolute -bottom-1.5 left-8 h-3 w-3 rotate-45 rounded-[2px] bg-court-brown" />
      </div>

      <section className="card px-4 pb-3.5 pt-3.5">
        <div className="flex items-start gap-2">
          <TrophyIcon className="mt-0.5 h-4 w-4 shrink-0 text-[#C98A52]" />
          <div>
            <h3 className="font-display text-[16px] font-extrabold leading-none text-court-ink">
              Today’s Leaderboard
            </h3>
            <p className="mt-1 text-[10px] font-semibold text-court-mute">
              Top verdicts (last 24 hours)
            </p>
          </div>
        </div>

        {game.sub && game.score ? (
          <div className="mt-1.5">
            <YourRow
              chip={`${game.sub.verdict} · ${game.score.actual}%`}
              chipColor={verdictStyle?.text}
              pts={game.score.score}
              label="pts"
              provisional={!game.score.fin}
            />
          </div>
        ) : (
          <p className="mt-2.5 rounded-xl bg-court-orangeTint px-2.5 py-2 text-[10.5px] font-bold leading-snug text-[#B4521A]">
            Submit today’s verdict to appear on this board.
          </p>
        )}
      </section>

      <section className="card px-4 pb-3.5 pt-3.5">
        <div className="flex items-start gap-2">
          <TrophyIcon className="mt-0.5 h-4 w-4 shrink-0 text-[#C98A52]" />
          <div>
            <h3 className="font-display text-[16px] font-extrabold leading-none text-court-ink">
              All-Time Leaderboard
            </h3>
            <p className="mt-1 text-[10px] font-semibold text-court-mute">
              Top scores (all time)
            </p>
          </div>
        </div>

        {game.stats.played > 0 ? (
          <div className="mt-1.5">
            <YourRow pts={game.karma} label="karma" />
            {game.history.some((entry) => !entry.score.fin) && (
              <p className="pb-1 text-[9.5px] font-semibold leading-snug text-court-mute">
                Provisional scores join your karma once they lock in.
              </p>
            )}
          </div>
        ) : (
          <p className="mt-2.5 rounded-xl bg-court-orangeTint px-2.5 py-2 text-[10.5px] font-bold leading-snug text-[#B4521A]">
            No ranked players yet. Play your first dilemma.
          </p>
        )}
      </section>

      <div className="flex items-end justify-between gap-2 px-1 pt-1">
        <p className="max-w-[232px] text-[10px] font-semibold leading-snug text-court-mute">
          This preview stores data on your device, so you are the only player. In
          Reddit, Redis fills these boards with everyone.
        </p>
        <div className="flex flex-col items-center">
          <MascotBadge className="h-11 w-11" />
          <p className="mt-1 max-w-[78px] text-center font-display text-[8.5px] font-extrabold uppercase leading-[1.2] text-[#B4703F]">
            More people. More drama.
          </p>
        </div>
      </div>
    </div>
  );
}
