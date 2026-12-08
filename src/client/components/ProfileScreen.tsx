import { useState } from "react";
import type { GameApi } from "../hooks/useGame";
import { VERDICT_STYLE } from "../game/types";
import { BadgeArt, JudgeAvatar } from "./art/BadgeArt";
import { GavelSketch } from "./art/Doodles";
import {
  ClipboardIcon,
  FlameIcon,
  GamepadIcon,
  RosetteIcon,
  TargetIcon,
  TrophyIcon,
} from "./art/icons";

export function ProfileScreen({
  game,
  dev = false,
}: {
  game: GameApi;
  dev?: boolean;
}) {
  const { stats, badges, history } = game;
  const [showAll, setShowAll] = useState(false);

  const level = 1 + Math.floor(stats.karma / 100);
  const progress = stats.karma % 100;

  const tiles = [
    { label: "Karma", value: `${stats.karma}`, Icon: ClipboardIcon },
    { label: "Streak", value: `${stats.streak}d`, Icon: FlameIcon },
    { label: "Best", value: `${stats.best}d`, Icon: TrophyIcon },
    { label: "Played", value: `${stats.played}`, Icon: GamepadIcon },
    { label: "Avg Accuracy", value: `${stats.avg}%`, Icon: TargetIcon },
    { label: "Badges", value: `${stats.badges}/5`, Icon: RosetteIcon },
  ];

  const visibleHistory = showAll ? history : history.slice(0, 2);

  return (
    <div className="space-y-3">
      <section className="card relative px-4 pb-4 pt-3.5">
        <div className="flex items-start gap-3">
          <JudgeAvatar className="h-[66px] w-[66px] shrink-0" />
          <div className="min-w-0 flex-1">
            <h2 className="font-display text-[22px] font-extrabold leading-none text-court-ink">
              Court Jester
            </h2>
            <p className="mt-1 text-[11px] font-semibold text-court-mute">
              @courtjester
            </p>
            <div className="mt-2 flex items-center gap-2">
              <span className="shrink-0 text-[9px] font-extrabold text-court-inkSoft">
                Level {level}
              </span>
              <div className="h-[7px] flex-1 overflow-hidden rounded-full bg-[#E6DCD1]">
                <div
                  className="h-full rounded-full bg-court-orange transition-[width] duration-700"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>
          </div>
        </div>

        <div className="relative mt-3 inline-block rounded-[14px] bg-court-brown px-3 py-1.5">
          <p className="font-display text-[10.5px] font-extrabold italic leading-snug text-white">
            “I sentence you to more memes.”
          </p>
          <span className="absolute -bottom-1 left-5 h-2.5 w-2.5 rotate-45 bg-court-brown" />
        </div>
      </section>

      <section className="card px-3.5 pb-3.5 pt-3.5">
        <h3 className="font-display text-[15.5px] font-extrabold text-court-ink">
          Your Stats
        </h3>
        <div className="mt-2 grid grid-cols-3 gap-2">
          {tiles.map(({ label, value, Icon }) => (
            <div
              key={label}
              className="rounded-2xl border-[1.5px] border-court-line bg-court-raised px-1 pb-2 pt-2 text-center shadow-soft"
            >
              <Icon className="mx-auto h-[15px] w-[15px] text-[#C98A52]" />
              <p className="mt-1 text-[9px] font-bold leading-tight text-court-mute">
                {label}
              </p>
              <p className="font-display text-[16px] font-extrabold leading-tight text-court-ink">
                {value}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="card px-3.5 pb-3.5 pt-3.5">
        <h3 className="font-display text-[15.5px] font-extrabold text-court-ink">
          Streak Milestones
        </h3>
        <div className="mt-2 flex items-center gap-1.5">
          {[3, 7, 14, 30].map((milestone) => {
            const reached = stats.best >= milestone;
            return (
              <span
                key={milestone}
                className={`inline-flex items-center gap-1 rounded-full px-2.5 py-[5px] text-[10.5px] font-extrabold ${
                  reached
                    ? "bg-court-orange text-white"
                    : "border-[1.5px] border-court-line bg-court-raised text-court-inkSoft"
                }`}
              >
                {milestone}d
                {reached && <span aria-label="reached">✓</span>}
              </span>
            );
          })}
          <GavelSketch className="ml-auto w-11 opacity-90" />
        </div>
      </section>

      <section className="card px-3.5 pb-3.5 pt-3.5">
        <h3 className="font-display text-[15.5px] font-extrabold text-court-ink">
          Your Badges
        </h3>
        <div className="mt-2 grid grid-cols-3 gap-2">
          {badges.map((badge) => (
            <div
              key={badge.id}
              className="rounded-2xl border-[1.5px] border-court-line bg-court-raised px-1.5 pb-2 pt-1.5 text-center"
            >
              <span
                className={`inline-block rounded-full px-1.5 py-[1px] text-[7.5px] font-extrabold tracking-[.03em] ${
                  badge.unlocked
                    ? "bg-[#F5D9C3] text-[#B4521A]"
                    : "bg-[#E4DED7] text-court-mute"
                }`}
              >
                {badge.unlocked ? "UNLOCKED" : "LOCKED"}
              </span>
              <BadgeArt
                id={badge.id}
                className={`mx-auto mt-1 h-[46px] w-[46px] ${
                  badge.unlocked ? "" : "grayscale"
                }`}
              />
              <p className="mt-1 text-[9.5px] font-extrabold leading-[1.12] text-court-ink">
                {badge.name}
              </p>
              <p className="mt-0.5 text-[8px] font-semibold leading-[1.2] text-court-mute">
                {badge.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="card px-3.5 pb-1.5 pt-3.5">
        <div className="flex items-center justify-between">
          <h3 className="font-display text-[15.5px] font-extrabold text-court-ink">
            Past Dilemmas
          </h3>
          {history.length > 2 && (
            <button
              type="button"
              onClick={() => setShowAll((value) => !value)}
              className="text-[10px] font-extrabold text-court-orange"
            >
              {showAll ? "Show less" : "See all"} ›
            </button>
          )}
        </div>

        {history.length === 0 ? (
          <div className="py-3 text-center">
            <p className="text-[11px] font-semibold text-court-mute">
              No cases on your record yet.
            </p>
            <button
              type="button"
              onClick={() => game.setTab("play")}
              className="mt-2 rounded-full bg-court-orange px-3 py-1.5 font-display text-[11px] font-extrabold text-white"
            >
              Judge today’s dilemma
            </button>
          </div>
        ) : (
          <div className="mt-1">
            {visibleHistory.map((entry) => {
              const style = VERDICT_STYLE[entry.sub.verdict];
              return (
                <div
                  key={entry.day}
                  className="flex items-center gap-2.5 border-b border-court-line py-2.5 last:border-0"
                >
                  <BadgeArt id="perfect" className="h-9 w-9 shrink-0 rounded-lg" />
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-[11.5px] font-extrabold leading-tight text-court-ink">
                      {entry.title}
                    </p>
                    <div className="mt-0.5 flex items-center gap-1.5">
                      <span
                        className="rounded-full bg-[#F3E7DA] px-1.5 py-[1px] text-[8.5px] font-extrabold"
                        style={{ color: style.text }}
                      >
                        {entry.sub.verdict} · {entry.sub.pred}%
                      </span>
                      <span className="text-[8.5px] font-bold text-court-mute">
                        {entry.score.fin ? "Final" : "Provisional"}
                      </span>
                    </div>
                    <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-[#E7DED4]">
                      <div
                        className="h-full rounded-full bg-court-orange transition-[width] duration-700"
                        style={{ width: `${entry.score.score}%` }}
                      />
                    </div>
                  </div>
                  <div className="shrink-0 text-right">
                    <p className="font-display text-[13px] font-extrabold leading-tight text-court-ink">
                      {entry.score.score} pts
                    </p>
                    {dev && (
                      <button
                        type="button"
                        onClick={() => game.simulate(entry.day)}
                        aria-label={`Simulate another vote on ${entry.title}`}
                        className="mt-0.5 rounded-full border border-court-line px-1.5 py-[1px] text-[8.5px] font-extrabold text-court-mute"
                      >
                        + sim
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}
