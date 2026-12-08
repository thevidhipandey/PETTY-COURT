import { emptyState } from "./engine";
import type { GameState, Verdict, VoteCounts } from "./types";

export const STORAGE_KEY = "aita_verdict_v1";

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function num(value: unknown, fallback = 0): number {
  return typeof value === "number" && Number.isFinite(value) ? value : fallback;
}

export function normalize(raw: unknown): GameState {
  const base = emptyState();
  if (!isRecord(raw)) return base;

  const subs: GameState["subs"] = {};
  if (isRecord(raw.subs)) {
    for (const [key, value] of Object.entries(raw.subs)) {
      if (
        isRecord(value) &&
        typeof value.verdict === "string" &&
        typeof value.pred === "number"
      ) {
        subs[Number(key)] = {
          verdict: value.verdict as GameState["subs"][number]["verdict"],
          pred: value.pred,
        };
      }
    }
  }

  const votes: GameState["votes"] = {};
  if (isRecord(raw.votes)) {
    for (const [key, value] of Object.entries(raw.votes)) {
      if (!isRecord(value)) continue;
      votes[Number(key)] = {
        YTA: num(value.YTA),
        NTA: num(value.NTA),
        ESH: num(value.ESH),
        NAH: num(value.NAH),
      } satisfies VoteCounts;
    }
  }

  const fin: GameState["fin"] = {};
  if (isRecord(raw.fin)) {
    for (const [key, value] of Object.entries(raw.fin)) {
      if (!isRecord(value)) continue;
      const day = Number(key);
      const sub = subs[day];
      if (!sub) continue;
      fin[day] = {
        score: num(value.score),
        fin: true,
        actual: num(value.actual),
        total: num(value.total),
        major: Boolean(value.major),
        why: value.why === "votes" ? "votes" : "day",
        verdict: sub.verdict,
        pred: sub.pred,
      };
    }
  }

  return {
    off: num(raw.off),
    subs,
    votes,
    karma: num(raw.karma),
    streak: num(raw.streak),
    best: num(raw.best),
    last: num(raw.last, -1),
    min: num(raw.min),
    fin,
  };
}

export function loadState(): GameState {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (!stored) return emptyState();
    return normalize(JSON.parse(stored));
  } catch {
    return emptyState();
  }
}

export function saveState(state: GameState): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    /* ignore */
  }
}

export function clearState(): void {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch {
    /* ignore */
  }
}

/** Fetch live multiplayer state + community vote totals from Devvit Redis */
export async function fetchServerState(): Promise<{
  username: string;
  state: GameState | null;
  sharedVotes: Record<number, VoteCounts>;
} | null> {
  try {
    const res = await fetch("/api/state");
    if (!res.ok) return null;
    const data = await res.json();
    return {
      username: data.username ?? "You",
      state: data.state ? normalize(data.state) : null,
      sharedVotes: data.sharedVotes ?? {},
    };
  } catch {
    return null;
  }
}

/** Submit a verdict to Devvit Redis so all Reddit players see the updated split */
export async function postServerVote(payload: {
  day: number;
  verdict: Verdict;
  state: GameState;
  todayScore?: number;
  totalKarma?: number;
}): Promise<Record<number, VoteCounts> | null> {
  try {
    const res = await fetch("/api/vote", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    if (!res.ok) return null;
    const data = await res.json();
    return data.sharedVotes ?? null;
  } catch {
    return null;
  }
}

/** Sync finalized scores/karma to Devvit Redis */
export async function syncServerState(payload: {
  day?: number;
  state: GameState;
  todayScore?: number;
  totalKarma?: number;
}): Promise<void> {
  try {
    await fetch("/api/sync", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
  } catch {
    /* ignore offline/preview fallback */
  }
}