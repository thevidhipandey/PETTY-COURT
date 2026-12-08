import { Hono } from 'hono';
import { redis, reddit } from '@devvit/web/server';

export const api = new Hono();

type Verdict = 'YTA' | 'NTA' | 'ESH' | 'NAH';
const VALID_VERDICTS: Verdict[] = ['YTA', 'NTA', 'ESH', 'NAH'];

async function getUsername(): Promise<string> {
  try {
    const user = await reddit.getCurrentUser();
    return user?.username ?? 'guest_juror';
  } catch {
    return 'guest_juror';
  }
}

async function getSharedVotesForDays(days: number[]): Promise<Record<number, Record<Verdict, number>>> {
  const result: Record<number, Record<Verdict, number>> = {};
  for (const day of days) {
    const raw = await redis.hGetAll(`pc:votes:${day}`);
    result[day] = {
      YTA: Number(raw.YTA ?? 0),
      NTA: Number(raw.NTA ?? 0),
      ESH: Number(raw.ESH ?? 0),
      NAH: Number(raw.NAH ?? 0),
    };
  }
  return result;
}

/** GET /api/state — Load user's saved GameState merged with live community vote counts */
api.get('/state', async (c) => {
  const username = await getUsername();
  const rawUser = await redis.get(`pc:user:${username}`);
  const userState = rawUser ? JSON.parse(rawUser) : null;

  // Fetch community votes for days 0..29 so all past & current dilemmas stay live
  const days = Array.from({ length: 30 }, (_, i) => i);
  const sharedVotes = await getSharedVotesForDays(days);

  return c.json({
    username,
    state: userState,
    sharedVotes,
  });
});

/** POST /api/vote — Record a player's verdict in the shared Redis pool + save their GameState */
api.post('/vote', async (c) => {
  const username = await getUsername();
  const body = await c.req.json<{
    day: number;
    verdict: Verdict;
    state: Record<string, unknown>;
    todayScore?: number;
    totalKarma?: number;
  }>();

  if (typeof body.day !== 'number' || !VALID_VERDICTS.includes(body.verdict)) {
    return c.json({ error: 'Invalid vote payload' }, 400);
  }

  // Prevent double-voting on the same dilemma day by the same Reddit user
  const voteGuardKey = `pc:voted:${body.day}:${username}`;
  const alreadyVoted = await redis.get(voteGuardKey);
  if (!alreadyVoted) {
    await redis.hIncrBy(`pc:votes:${body.day}`, body.verdict, 1);
    await redis.set(voteGuardKey, '1');
  }

  // Persist player state
  if (body.state) {
    await redis.set(`pc:user:${username}`, JSON.stringify(body.state));
  }

  // Update live Reddit leaderboards
  if (typeof body.totalKarma === 'number') {
    await redis.zAdd('pc:lb:alltime', { member: username, score: body.totalKarma });
  }
  if (typeof body.todayScore === 'number') {
    await redis.zAdd(`pc:lb:day:${body.day}`, { member: username, score: body.todayScore });
  }

  const sharedVotes = await getSharedVotesForDays([body.day]);
  return c.json({ ok: true, sharedVotes });
});

/** POST /api/sync — Save updated GameState (e.g., when a 5-vote final lock-in resolves) */
api.post('/sync', async (c) => {
  const username = await getUsername();
  const body = await c.req.json<{
    day?: number;
    state: Record<string, unknown>;
    todayScore?: number;
    totalKarma?: number;
  }>();

  if (body.state) {
    await redis.set(`pc:user:${username}`, JSON.stringify(body.state));
  }
  if (typeof body.totalKarma === 'number') {
    await redis.zAdd('pc:lb:alltime', { member: username, score: body.totalKarma });
  }
  if (typeof body.day === 'number' && typeof body.todayScore === 'number') {
    await redis.zAdd(`pc:lb:day:${body.day}`, { member: username, score: body.todayScore });
  }

  return c.json({ ok: true });
});

/** GET /api/leaderboards?day=0 — Fetch real Today & All-Time Reddit player rankings */
api.get('/leaderboards', async (c) => {
  const day = Number(c.req.query('day') ?? 0);
  const username = await getUsername();

  const [todayTop, allTimeTop] = await Promise.all([
    redis.zRange(`pc:lb:day:${day}`, 0, 19, { by: 'rank', reverse: true }),
    redis.zRange('pc:lb:alltime', 0, 19, { by: 'rank', reverse: true }),
  ]);

  return c.json({
    username,
    today: todayTop.map((entry) => ({ name: entry.member, score: entry.score })),
    allTime: allTimeTop.map((entry) => ({ name: entry.member, score: entry.score })),
  });
});
