# ⚖️ Petty Court

**Judge the drama. Predict the crowd.**  
A daily Reddit-native social prediction game built with **Devvit Web**, **React**, **TypeScript**, **Hono**, and **Redis**—playable directly inside a Reddit post.

🔗 **Play Live on Reddit:** [r/petty_court_dev](https://www.reddit.com/r/petty_court_dev/)  
📦 **Devvit App:** [developers.reddit.com/apps/petty-court](https://developers.reddit.com/apps/petty-court)

---

## 🎯 What Is Petty Court?

Every day brings a bite-sized interpersonal dilemma straight to the bench. Instead of just voting on who is right, **Petty Court** challenges you to read the room and predict how the rest of Reddit will rule:

1. **Read the Daily Case** — A concise everyday conflict drops directly inside your feed.
2. **Cast Your Verdict** — Rule **YTA** *(You're the Asshole)*, **NTA** *(Not the Asshole)*, **ESH** *(Everyone Sucks Here)*, or **NAH** *(No Assholes Here)*.
3. **Predict the Crowd Split** — Slide to estimate what percentage (`0%–100%`) of players will agree with your verdict.
4. **Score Karma & Rank Up** — Earn accuracy points, maintain your daily streak, unlock juror badges, and compete on live **Today** and **All-Time** leaderboards.

---

## ✨ Key Features

- **Native In-Feed Reddit Experience:** Built on Devvit Web so players can judge cases, slide predictions, and inspect community bars without leaving their Reddit feed.
- **Real-Time Multiplayer Sync via Redis:** Live vote tallies (`pc:votes:*`) and player profiles/streaks (`pc:user:*`) persist across accounts and devices through Hono API routes (`/api/state`, `/api/vote`, `/api/sync`).
- **Editorial Courtroom Aesthetic:** Custom hand-drawn courtroom doodles (gavel, scales of justice, court ledger), warm paper palette, and mobile-friendly touch controls with verdict-to-slider auto-scroll.
- **Daily & All-Time Leaderboards:** Live ranking system rewarding both verdict consensus and crowd-percentage accuracy.

---

## 🛠️ Tech Stack

- **Platform:** Reddit Devvit Web (`@devvit/web`)
- **Frontend:** React, TypeScript, Vite, Tailwind CSS
- **Backend:** Hono (Devvit server runtime)
- **Database & State:** Devvit Redis (multiplayer vote aggregation, streaks, leaderboards) + `localStorage` client caching

---

## 📂 Project Structure

```text
petty-court/
├── devvit.json                  # Devvit app & custom post entrypoint configuration
├── src/
│   ├── client/
│   │   ├── components/          # PlayScreen, PredictionCard, VerdictGrid, CommunityBars, RanksScreen, ProfileScreen
│   │   │   └── art/             # Custom hand-drawn courtroom SVG doodles & icons
│   │   ├── game/                # Daily dilemmas, scoring logic, types, and storage helpers
│   │   └── hooks/               # useGame state & Redis API synchronization
│   └── server/
│       └── routes/              # Hono API endpoints (/api/state, /api/vote, /api/sync) backed by Redis
└── package.json
```

---

## 🚀 Running Locally

```bash
# 1. Clone the repository
git clone https://github.com/thevidhipandey/petty-court.git
cd petty-court

# 2. Install dependencies
npm install

# 3. Build client & server bundles
npm run build

# 4. Log in to Reddit Devvit CLI (if not already authenticated)
npx devvit login

# 5. Stream live to your test subreddit via Devvit Playtest
npx devvit playtest r/petty_court_dev
```

---

## 👩‍💻 Author

Built by **Vidhi Pandey**

* **Linkedin:** [Vidhi Pandey](https://linkedin.com/in/thevidhipandey)
* **GitHub:** [@thevidhipandey](https://github.com/thevidhipandey)
* **Reddit App:** [Petty Court on Devvit](https://developers.reddit.com/apps/petty-court)
