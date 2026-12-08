import { JudgeSnoo } from "./art/JudgeSnoo";
import { LolBubble, TeaBubble } from "./art/Doodles";
import { FlameIcon, HelpIcon, StarIcon } from "./art/icons";

export function Header({
  streak,
  karma,
  onHelp,
}: {
  streak: number;
  karma: number;
  onHelp: () => void;
}) {
  return (
    <header className="relative pt-3">
      <div className="relative flex items-start">
        <JudgeSnoo className="-ml-2 h-[102px] w-[108px] shrink-0" />
        <div className="min-w-0 flex-1 pl-1 pt-3">
          <h1 className="font-display text-[38px] font-extrabold leading-[0.84] tracking-[-1.4px]">
            <span className="block text-court-ink">Petty</span>
            <span className="block text-court-orange">Court</span>
          </h1>
          <p className="mt-1.5 max-w-[212px] text-[12px] font-bold leading-[1.25] text-court-inkSoft">
            Judge the drama. Predict the crowd.
          </p>
        </div>
        <LolBubble className="absolute -top-1 right-0 w-[60px] rotate-[-4deg]" />
      </div>

      <div className="mt-2 flex items-center gap-1.5">
        <span className="chip bg-court-orange text-white shadow-pill">
          <FlameIcon className="h-3.5 w-3.5" />
          {streak}
        </span>
        <span className="chip border border-court-line bg-court-card text-court-ink">
          <StarIcon className="h-3.5 w-3.5 text-[#4A4038]" />
          {karma}
        </span>
        <button
          type="button"
          onClick={onHelp}
          className="chip border-[1.5px] border-[#CFC2B6] bg-transparent text-court-ink transition active:translate-y-[1px]"
        >
          <HelpIcon className="h-4 w-4" />
          How scoring works
        </button>
        <TeaBubble className="-mt-1 ml-auto w-[46px] shrink-0" />
      </div>
    </header>
  );
}
