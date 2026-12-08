import { DIL } from "./dilemmas";
import { VERDICTS } from "./types";
import type {
  Badge,
  GameState,
  ScoredSubmission,
  Submission,
  Verdict,
  VoteCounts,
} from "./types";

/** Votes needed before a score freezes. */
export const LOCK_THRESHOLD = 5;

const DAY_MS = 86_400_000;

export function emptyCounts(): VoteCounts {
  return { YTA: 0, NTA: 0, ESH: 0, NAH: 0 };
}

export function emptyState(): GameState {
  return {
    off: 0,
    subs: {},
    votes: {},
    karma: 0,
    streak: 0,
    best: 0,
    last: -1,
    min: 0,
    fin: {},
  };
}

/** `day()` in the original: manual offset + current UTC day number. */
export function dayOf(state: GameState, now: number = Date.now()): number {
  return state.off + Math.floor(now / DAY_MS);
}

export function dilemmaIndex(day: number): number {
  return ((day % DIL.length) + DIL.length) % DIL.length;
}

export function dilemmaFor(day: number): readonly [string, string] {
  return DIL[dilemmaIndex(day)];
}

export function dist(
  state: GameState,
  day: number,
): { v: VoteCounts; t: number } {
  const v: VoteCounts = { ...emptyCounts(), ...(state.votes[day] ?? {}) };
  let t = 0;
  for (const x of VERDICTS) t += v[x];
  return { v, t };
}

export function pct(state: GameState, day: number, verdict: Verdict): number {
  const { v, t } = dist(state, day);
  return t ? Math.round((100 * v[verdict]) / t) : 0;
}

/** Ties resolve to the earliest verdict in YTA/NTA/ESH/NAH order, as before. */
export function majority(state: GameState, day: number): Verdict {
  const { v } = dist(state, day);
  let best: Verdict | null = null;
  for (const x of VERDICTS) {
    if (!best || v[x] > v[best]) best = x;
  }
  return best ?? "YTA";
}

/**
 * Pure version of the original `sc()`; returns `undefined` when nothing was
 * submitted for that day.
 */
export function computeScore(
  state: GameState,
  day: number,
  today: number,
): ScoredSubmission | undefined {
  const sub = state.subs[day];
  if (!sub) return undefined;
  const { t } = dist(state, day);
  const actual = pct(state, day, sub.verdict);
  const score = Math.max(0, 100 - 2 * Math.abs(sub.pred - actual));
  const fin = t >= LOCK_THRESHOLD || day < today;
  return {
    score,
    fin,
    actual,
    total: t,
    major: majority(state, day) === sub.verdict,
    why: t >= LOCK_THRESHOLD ? "votes" : "day",
    verdict: sub.verdict,
    pred: sub.pred,
  };
}

/** Frozen scores never move again; everything else is recomputed live. */
export function scoreFor(
  state: GameState,
  day: number,
  today: number,
): ScoredSubmission | undefined {
  return state.fin[day] ?? computeScore(state, day, today);
}

export function karmaOf(state: GameState, today: number): number {
  let total = 0;
  for (const key of Object.keys(state.subs)) {
    const r = scoreFor(state, Number(key), today);
    if (r?.fin) total += r.score;
  }
  return total;
}

/**
 * Persists any score that has just become final back into `state.fin`, which is
 * what makes provisional → final a one-way door.
 */
export function settle(state: GameState, now: number = Date.now()): GameState {
  const today = dayOf(state, now);
  let fin = state.fin;
  let changed = false;
  for (const key of Object.keys(state.subs)) {
    const day = Number(key);
    if (fin[day]) continue;
    const r = computeScore(state, day, today);
    if (r?.fin) {
      if (!changed) {
        fin = { ...fin };
        changed = true;
      }
      fin[day] = r;
    }
  }
  const next = changed ? { ...state, fin } : state;
  const karma = karmaOf(next, today);
  return karma === next.karma ? next : { ...next, karma };
}

export function applyVerdict(
  state: GameState,
  verdict: Verdict,
  pred: number,
  today: number,
): GameState {
  if (state.subs[today]) return state;
  const v: VoteCounts = { ...emptyCounts(), ...(state.votes[today] ?? {}) };
  v[verdict] += 1;
  const streak = state.last === today - 1 ? state.streak + 1 : 1;
  return {
    ...state,
    votes: { ...state.votes, [today]: v },
    subs: { ...state.subs, [today]: { verdict, pred } },
    streak,
    last: today,
    best: Math.max(state.best, streak),
  };
}

export function applySimVote(
  state: GameState,
  day: number,
  verdict?: Verdict,
): GameState {
  const pick =
    verdict ?? VERDICTS[Math.floor(Math.random() * VERDICTS.length)];
  const v: VoteCounts = { ...emptyCounts(), ...(state.votes[day] ?? {}) };
  v[pick] += 1;
  return { ...state, votes: { ...state.votes, [day]: v } };
}

export function skipDay(state: GameState): GameState {
  return { ...state, off: state.off + 1 };
}

export function badgesFor(state: GameState, today: number): Badge[] {
  const finalScores = Object.keys(state.subs)
    .map(Number)
    .map((day) => scoreFor(state, day, today))
    .filter((r): r is ScoredSubmission => Boolean(r?.fin));

  const mindReader = finalScores.filter((s) => s.score >= 90).length;
  const minority = finalScores.filter((s) => !s.major).length;

  return [
    {
      id: "mind-reader",
      name: "Mind Reader",
      desc: "Five predictions scoring 90+",
      unlocked: mindReader >= 5,
    },
    {
      id: "hivemind",
      name: "Hivemind",
      desc: "Reach a 7-day streak",
      unlocked: state.best >= 7,
    },
    {
      id: "unpopular",
      name: "Unpopular Opinion",
      desc: "Pick the minority verdict 5 times",
      unlocked: minority >= 5,
    },
    {
      id: "judge",
      name: "The Judge",
      desc: "Complete 10 dilemmas",
      unlocked: finalScores.length >= 10,
    },
    {
      id: "perfect",
      name: "Perfect Verdict",
      desc: "Score 100 on a prediction",
      unlocked: finalScores.some((s) => s.score === 100),
    },
  ];
}

export interface ProfileStats {
  karma: number;
  streak: number;
  best: number;
  played: number;
  avg: number;
  badges: number;
}

export function statsFor(state: GameState, today: number): ProfileStats {
  const days = Object.keys(state.subs).map(Number);
  const finals = days.filter((day) => scoreFor(state, day, today)?.fin);
  const karma = karmaOf(state, today);
  return {
    karma,
    streak: state.streak,
    best: state.best,
    played: days.length,
    avg: finals.length ? Math.round(karma / finals.length) : 0,
    badges: badgesFor(state, today).filter((b) => b.unlocked).length,
  };
}

export interface HistoryEntry {
  day: number;
  title: string;
  sub: Submission;
  score: ScoredSubmission;
}

export function historyFor(state: GameState, today: number): HistoryEntry[] {
  return Object.keys(state.subs)
    .map(Number)
    .sort((a, b) => b - a)
    .map((day) => {
      const sub = state.subs[day];
      const score = scoreFor(state, day, today);
      if (!score) return null;
      return { day, title: dilemmaFor(day)[0], sub, score };
    })
    .filter((entry): entry is HistoryEntry => Boolean(entry));
}
