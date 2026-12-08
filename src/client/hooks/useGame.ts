import { useCallback, useEffect, useMemo, useState } from "react";
import {
  applySimVote,
  applyVerdict,
  badgesFor,
  dayOf,
  dilemmaFor,
  dilemmaIndex,
  emptyState,
  historyFor,
  karmaOf,
  scoreFor,
  settle,
  skipDay,
  statsFor,
} from "../game/engine";
import {
  clearState,
  fetchServerState,
  loadState,
  postServerVote,
  saveState,
  syncServerState,
} from "../game/storage";
import type { GameState, Tab, Verdict } from "../game/types";

export function useGame() {
  const [state, setState] = useState<GameState>(() => settle(loadState()));
  const [username, setUsername] = useState<string>("You");
  const [tab, setTab] = useState<Tab>("play");
  const [pick, setPick] = useState<Verdict | null>(null);
  const [pred, setPred] = useState(50);
  const [help, setHelp] = useState(false);

  const today = dayOf(state);

  // Hydrate personal state + live community vote totals from Devvit Redis on mount
  useEffect(() => {
    let cancelled = false;
    fetchServerState().then((remote) => {
      if (cancelled || !remote) return;
      if (remote.username) setUsername(remote.username);

      setState((current) => {
        const base = remote.state ?? current;
        const mergedVotes = { ...base.votes };
        for (const [dayKey, counts] of Object.entries(remote.sharedVotes)) {
          const d = Number(dayKey);
          const local = mergedVotes[d] ?? { YTA: 0, NTA: 0, ESH: 0, NAH: 0 };
          mergedVotes[d] = {
            YTA: Math.max(local.YTA, counts.YTA ?? 0),
            NTA: Math.max(local.NTA, counts.NTA ?? 0),
            ESH: Math.max(local.ESH, counts.ESH ?? 0),
            NAH: Math.max(local.NAH, counts.NAH ?? 0),
          };
        }
        const next = settle({ ...base, votes: mergedVotes });
        saveState(next);

        // If settle() newly finalized a 5-vote score, sync updated karma to Redis
        const dNow = dayOf(next);
        const scNow = scoreFor(next, dNow, dNow);
        if (next.fin[dNow] && !base.fin[dNow]) {
          void syncServerState({
            day: dNow,
            state: next,
            todayScore: scNow?.score,
            totalKarma: karmaOf(next, dNow),
          });
        }
        return next;
      });
    });
    return () => {
      cancelled = true;
    };
  }, []);

  const commit = useCallback((update: (current: GameState) => GameState) => {
    setState((current) => {
      const next = settle(update(current));
      saveState(next);
      return next;
    });
  }, []);

  const submit = useCallback(() => {
    if (!pick) return;
    const verdict = pick;
    const guess = pred;
    const activeDay = dayOf(state);

    const next = settle(applyVerdict(state, verdict, guess, activeDay));
    saveState(next);
    setState(next);
    setTab("play");

    const dayScore = scoreFor(next, activeDay, activeDay)?.score;
    const totalKarma = karmaOf(next, activeDay);

    // Push vote to shared Devvit Redis pool and merge back live community counts
    void postServerVote({
      day: activeDay,
      verdict,
      state: next,
      todayScore: dayScore,
      totalKarma,
    }).then((sharedVotes) => {
      if (!sharedVotes || !sharedVotes[activeDay]) return;
      setState((latest) => {
        const synced = settle({
          ...latest,
          votes: {
            ...latest.votes,
            [activeDay]: {
              YTA: Math.max(latest.votes[activeDay]?.YTA ?? 0, sharedVotes[activeDay].YTA ?? 0),
              NTA: Math.max(latest.votes[activeDay]?.NTA ?? 0, sharedVotes[activeDay].NTA ?? 0),
              ESH: Math.max(latest.votes[activeDay]?.ESH ?? 0, sharedVotes[activeDay].ESH ?? 0),
              NAH: Math.max(latest.votes[activeDay]?.NAH ?? 0, sharedVotes[activeDay].NAH ?? 0),
            },
          },
        });
        saveState(synced);
        const settledScore = scoreFor(synced, activeDay, activeDay)?.score;
        void syncServerState({
          day: activeDay,
          state: synced,
          todayScore: settledScore,
          totalKarma: karmaOf(synced, activeDay),
        });
        return synced;
      });
    });
  }, [pick, pred, state]);

  const simulate = useCallback(
    (day?: number) => {
      commit((current) => applySimVote(current, day ?? dayOf(current)));
    },
    [commit],
  );

  const nextDay = useCallback(() => {
    commit((current) => skipDay(current));
    setPick(null);
    setPred(50);
    setTab("play");
  }, [commit]);

  const reset = useCallback(() => {
    clearState();
    setState(settle(emptyState()));
    setPick(null);
    setPred(50);
    setTab("play");
  }, []);

  const dilemma = useMemo(() => dilemmaFor(today), [today]);
  const karma = useMemo(() => karmaOf(state, today), [state, today]);
  const stats = useMemo(() => statsFor(state, today), [state, today]);
  const badges = useMemo(() => badgesFor(state, today), [state, today]);
  const history = useMemo(() => historyFor(state, today), [state, today]);
  const score = useMemo(() => scoreFor(state, today, today), [state, today]);
  const sub = state.subs[today];

  return {
    state,
    username,
    today,
    tab,
    setTab,
    pick,
    setPick,
    pred,
    setPred,
    help,
    setHelp,
    dilemma,
    dilemmaNumber: dilemmaIndex(today) + 1,
    sub,
    score,
    karma,
    stats,
    badges,
    history,
    submit,
    simulate,
    nextDay,
    reset,
  };
}

export type GameApi = ReturnType<typeof useGame>;