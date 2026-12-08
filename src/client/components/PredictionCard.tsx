import type { CSSProperties } from "react";
import { Sparkle, Squiggle } from "./art/Doodles";

export function PredictionCard({
  pred,
  onChange,
}: {
  pred: number;
  onChange: (value: number) => void;
}) {
  return (
    <section className="card px-4 pb-4 pt-3.5">
      <h2 className="max-w-[240px] font-display text-[16.5px] font-extrabold leading-[1.18] text-court-ink">
        What share of players will pick your verdict?
      </h2>

      <div className="mt-2 flex items-center gap-3">
        <div className="shrink-0">
          <div className="font-display text-[46px] font-extrabold leading-none tracking-[-1px] text-court-orange">
            {pred}
            <span className="text-[28px]">%</span>
          </div>
          <Squiggle className="mt-1 w-[84px] text-court-orange" />
        </div>

        <div className="min-w-0 flex-1 border-l border-court-line pl-3">
          <div className="relative">
            <Sparkle className="absolute -top-1 right-3 h-2.5 w-2.5 text-[#FFB08A]" />
            <input
              type="range"
              min={0}
              max={100}
              step={1}
              value={pred}
              onChange={(event) => onChange(Number(event.target.value))}
              className="pc-range touch-none"
              style={{ "--p": `${pred}%`, touchAction: "none" } as CSSProperties}
              aria-label="Predicted percentage of players who will pick your verdict"
            />
          </div>
          <div className="mt-0.5 flex justify-between px-1 text-[10px] font-bold text-court-mute">
            <span>0%</span>
            <span>100%</span>
          </div>
        </div>
      </div>
    </section>
  );
}