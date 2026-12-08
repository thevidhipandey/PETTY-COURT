import type { Tab } from "../game/types";

const TABS: { id: Tab; label: string }[] = [
  { id: "play", label: "Play" },
  { id: "ranks", label: "Ranks" },
  { id: "profile", label: "Profile" },
];

export function Tabs({
  value,
  onChange,
}: {
  value: Tab;
  onChange: (tab: Tab) => void;
}) {
  return (
    <div
      role="tablist"
      aria-label="Petty Court sections"
      className="mt-3 flex rounded-[24px] border border-court-line bg-court-card p-1.5 shadow-soft"
    >
      {TABS.map((tab) => {
        const selected = value === tab.id;
        return (
          <button
            key={tab.id}
            type="button"
            role="tab"
            aria-selected={selected}
            onClick={() => onChange(tab.id)}
            className={`h-[42px] flex-1 rounded-[18px] font-display text-[15px] font-extrabold transition ${
              selected
                ? "bg-court-orange text-white shadow-pill"
                : "text-[#3A302A] active:translate-y-[1px]"
            }`}
          >
            {tab.label}
          </button>
        );
      })}
    </div>
  );
}
