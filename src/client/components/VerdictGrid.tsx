import { VERDICT_NAMES, VERDICT_STYLE, VERDICTS } from "../game/types";
import type { Verdict } from "../game/types";
import { CheckIcon } from "./art/icons";

export function VerdictGrid({
  pick,
  onPick,
}: {
  pick: Verdict | null;
  onPick: (verdict: Verdict) => void;
}) {
  return (
    <div className="grid grid-cols-2 gap-2.5">
      {VERDICTS.map((verdict) => {
        const active = pick === verdict;
        const style = VERDICT_STYLE[verdict];
        return (
          <button
            key={verdict}
            type="button"
            onClick={() => onPick(verdict)}
            aria-pressed={active}
            className={`relative h-[84px] rounded-[18px] px-3 py-2.5 text-left transition active:scale-[.985] ${
              active
                ? "border-[2.5px] border-court-orange bg-[#FDE4D3]"
                : "border-[1.5px] border-court-line bg-court-raised shadow-soft"
            }`}
          >
            <span
              className="block font-display text-[23px] font-extrabold leading-none"
              style={{ color: style.text }}
            >
              {verdict}
            </span>
            <span className="mt-1.5 block max-w-[80px] text-[11.5px] font-bold leading-[1.2] text-court-mute">
              {VERDICT_NAMES[verdict]}
            </span>
            {active && (
              <span className="absolute right-2.5 top-2.5 grid h-9 w-9 place-items-center rounded-full border-2 border-court-orange bg-white/70">
                <CheckIcon className="h-[18px] w-[18px] text-[#17803A]" />
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}
