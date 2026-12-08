import { useRef } from "react";
import type { GameApi } from "../hooks/useGame";
import type { Verdict } from "../game/types";
import { CommunityBars } from "./CommunityBars";
import { PredictionCard } from "./PredictionCard";
import { ResultsCard } from "./ResultsCard";
import { VerdictGrid } from "./VerdictGrid";
import {
  CourtBook,
  DramaJustice,
  GavelSketch,
  SmileyDoodle,
  UpDownDoodle,
} from "./art/Doodles";
import { ChevronIcon } from "./art/icons";

export function PlayScreen({ game }: { game: GameApi }) {
  const { state, today, sub, score, dilemma, dilemmaNumber } = game;
  const predictionSectionRef = useRef<HTMLDivElement>(null);

  const handlePick = (verdict: Verdict) => {
    game.setPick(verdict);
    // Smoothly scroll the prediction slider & submit button into view on mobile
    requestAnimationFrame(() => {
      predictionSectionRef.current?.scrollIntoView({
        behavior: "smooth",
        block: "center",
      });
    });
  };

  if (sub && score) {
    return (
      <div className="space-y-3 pb-6">
        <ResultsCard score={score} />
        <CommunityBars state={state} day={today} mine={sub.verdict} />
        <DramaJustice className="mx-auto mt-1 w-full max-w-[330px] opacity-90" />
      </div>
    );
  }

  return (
    <div className="space-y-2.5 pb-6">
      <section className="card relative px-3.5 pb-4 pt-3 sm:px-4 sm:pb-5 sm:pt-3.5">
        <UpDownDoodle className="absolute right-2.5 top-2.5 w-[52px] sm:w-[56px]" />

        <span className="tag">Daily dilemma #{dilemmaNumber}</span>
        <h2 className="mt-1.5 max-w-[235px] font-display text-[21px] font-extrabold leading-[1.12] tracking-[-.4px] text-court-ink sm:mt-2 sm:text-[22.5px]">
          {dilemma[0]}
        </h2>
        <p className="mt-1.5 text-[12.5px] font-semibold leading-[1.48] text-court-inkSoft sm:mt-2 sm:text-[13px] sm:leading-[1.52]">
          {dilemma[1]}
        </p>

        <div className="my-2.5 h-px bg-court-line sm:my-3.5" />

        <VerdictGrid pick={game.pick} onPick={handlePick} />

        <SmileyDoodle className="absolute -bottom-3 right-1.5 w-10 rotate-[3deg] sm:w-11" />
      </section>

      <div ref={predictionSectionRef} className="space-y-2.5">
        <PredictionCard pred={game.pred} onChange={game.setPred} />

        <button
          type="button"
          className="btn-primary"
          disabled={!game.pick}
          onClick={game.submit}
        >
          Lock in my verdict
          <ChevronIcon className="h-4 w-4" />
        </button>
      </div>

      <div className="flex items-end justify-between pt-0.5">
        <GavelSketch className="w-[84px] opacity-90 sm:w-[92px]" />
        <CourtBook className="w-[120px] opacity-90 sm:w-[132px]" />
      </div>
    </div>
  );
}