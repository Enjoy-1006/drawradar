# DrawRadar — Never Miss a Free Giveaway

DrawRadar collects free giveaways from across social platforms, sorts them by draw
time, and reminds you before winners are announced — so a 30-second repost never
slips through the cracks.

Built for the **AWS Amplify Your Ideas** hackathon (Daily Life Enhancement).

## Why

Every day, brands and creators run free giveaways on social platforms: a phone, a
coffee voucher, a cash prize — entry is usually just a follow, a like, or a repost.
The problem is discovery and timing. Giveaways are scattered across feeds, buried
by algorithms, and many close within 48 hours. People who love freebies either
scroll endlessly or miss the draw entirely.

DrawRadar turns that chaos into one calm radar screen: what's live, what it costs
to enter (nothing), when it draws, and whether you've entered yet.

## Features

- **Aggregated feed** of free giveaways with prize, organizer, entry count and winner count
- **Sort by draw time, prize value, or best odds** — urgent draws (<48h) are highlighted
- **Category filters**: Digital, Food & Drink, Beauty, Travel, Shows, Gaming, Home,
  Gift Cards, Sports, Pets
- **Full-text search** across titles, organizers and prizes
- **One-tap jump to the original post** (mobile-friendly `m.weibo.cn` links) plus
  one-tap link copying for in-app browsers that block deep links
- **Entry status tracking**: To confirm → Entered → Won / Didn't win, persisted per user
- **Live countdown** to every draw, and a stats bar ("drawing within 48h")
- **Bilingual UI** (English / 中文） with one-tap switching
- **Ethical by design**: DrawRadar never auto-enters on your behalf — you confirm
  each entry yourself, which keeps accounts safe and within platform rules

## Tech stack

- **Frontend**: React 18 + Vite (this repo, runs locally today)
- **Planned backend (AWS Amplify Gen 2)**:
  - **Auth** (Amazon Cognito) — email sign-in so entry status syncs across devices
  - **Data** (AppSync + DynamoDB) — `Giveaway` and `UserEntry` models; the seed
    data shape in `src/data.js` already mirrors this schema
  - **Hosting** — Amplify Hosting on the free tier, connected to this GitHub repo
  - **Scheduled ingestion** — a daily job collects new public giveaways, dedupes by
    post ID, and normalizes links to the mobile format users can actually open

## Run locally

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build into dist/
npm run preview  # preview the production build
```

## Deploy to AWS Amplify (placeholder — account setup pending)

1. Create an AWS account and open the Amplify console.
2. "Create new app" → connect this GitHub repository (public).
3. Amplify auto-detects Vite; build command `npm run build`, output directory `dist`.
4. Add Gen 2 backend: `npm create amplify@latest`, define Auth + Data models
   (`Giveaway`, `UserEntry`), then `npx ampx sandbox` for local backend testing.
5. Deploy; verify the public URL stays online through the judging period.

## Data note

The current build ships with clearly labeled **sample data** (`SAMPLE` badge in the
UI) modeled on real giveaway structures. Live ingestion replaces it once the
Amplify backend is connected. Always check the original post for official rules.

## License

MIT
