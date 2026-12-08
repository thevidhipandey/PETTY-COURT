export const VERDICTS = ["YTA", "NTA", "ESH", "NAH"] as const;

export type Verdict = (typeof VERDICTS)[number];

// U+2011 keeps "A‑hole" on one line inside the narrow verdict tiles.
export const VERDICT_NAMES: Record<Verdict, string> = {
  YTA: "You’re the A‑hole",
  NTA: "Not the A‑hole",
  ESH: "Everyone Sucks Here",
  NAH: "No A‑holes Here",
};

/** Label ink + community-bar fill taken from the mockups. */
export const VERDICT_STYLE: Record<
  Verdict,
  { text: string; bar: string; tint: string }
> = {
  YTA: { text: "#C8231B", bar: "#5FA8A0", tint: "#FBEAE7" },
  NTA: { text: "#17803A", bar: "#FF4500", tint: "#EAF4EC" },
  ESH: { text: "#7A2DA6", bar: "#9AA88F", tint: "#F3ECF7" },
  NAH: { text: "#12306B", bar: "#A492C9", tint: "#EAEEF7" },
};

export type VoteCounts = Record<Verdict, number>;

export interface Submission {
  verdict: Verdict;
  pred: number;
}

export interface ScoreResult {
  score: number;
  fin: boolean;
  actual: number;
  total: number;
  major: boolean;
  why: "votes" | "day";
}

/** A score joined with the answer that produced it. */
export interface ScoredSubmission extends ScoreResult {
  verdict: Verdict;
  pred: number;
}

export interface GameState {
  /** Manual day offset from the dev controls. */
  off: number;
  subs: Record<number, Submission>;
  votes: Record<number, VoteCounts>;
  karma: number;
  streak: number;
  best: number;
  last: number;
  min: number;
  fin: Record<number, ScoredSubmission>;
}

export interface Badge {
  id: string;
  name: string;
  desc: string;
  unlocked: boolean;
}

export type Tab = "play" | "ranks" | "profile";
