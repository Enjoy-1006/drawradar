# DrawRadar — Never Miss a Free Giveaway

DrawRadar collects free giveaways from across social platforms into one calm
radar screen: what you can win, what entry requires, when it draws, and
whether you have entered yet — so a thirty-second repost never slips through
the cracks.

- **Live demo:** https://drawradar.amplify.app
- **Repository:** https://github.com/Enjoy-1006/drawradar
- **Hackathon:** AWS Amplify Your Ideas — **Daily Life Enhancement** category

## Why

Every day, brands and creators run free giveaways on social platforms such as
Weibo: a phone, coffee vouchers, a cash prize pool — entry is usually just a
follow, a like, or a repost. The problem is discovery, timing, and links.
Giveaways are scattered across feeds and buried by them; many draw within
hours, and the draw time is often the only deadline given. Links copied in
one format may not open in another — a `sina.cn` mirror link, for example,
can be impossible to find or open inside the Weibo app — so even finding a
giveaway does not mean being able to enter it before the draw.

DrawRadar was built from that daily frustration: it collects and organizes
giveaways, highlights what is drawing soon, links straight back to the
original post, and tracks your participation. It deliberately **never
auto-enters on your behalf** — you review, confirm, and enter yourself, which
keeps accounts safe and within platform rules.

## Features

- **Aggregated giveaways** with prize, prize value, organizer, winner count,
  entry count, and a source link to the original post
- **Sort by draw time, prize value, or best odds**
- **10 category filters:** Digital, Food & Drink, Beauty, Travel, Shows &
  Tickets, Gaming, Home, Gift Cards, Sports, Pets
- **Search** across titles, organizers, and prizes
- **Detail view** for each giveaway, including exactly how to enter
- **One-tap jump to the original post**, plus **one-tap copy link** as a
  fallback for in-app browsers that block deep links
- **Participation status tracking:** to confirm → entered → won / didn't win
- **Live countdown** to every draw, with draws closing within **48 hours
  highlighted**
- **Bilingual UI** (English / 中文） with one-tap switching
- **Sample data clearly labeled** with a `SAMPLE` badge (see Data notes)
- **Ethical by design:** collect and organize only; the user confirms and
  enters every giveaway themselves — no automated entry, ever

## Screenshots

> Screenshot placeholders — replace with real captures of the deployed site
> before final submission:
>
> - `docs/screenshot-home.png` — home / radar screen with 48-hour highlights
> - `docs/screenshot-detail.png` — giveaway detail with how-to-enter and
>   source link
> - `docs/screenshot-mobile.png` — mobile view
>
> Capture at 1920×1080 (desktop) with the browser at 100% zoom, and make sure
> no personal account information is visible.

## Tech architecture

- **Frontend:** React 18 + Vite
- **Hosting:** AWS Amplify Hosting, Sydney region (`ap-southeast-2`),
  connected to this GitHub repository — pushing to the `main` branch
  automatically rebuilds and redeploys the site
- **Backend:** deployed with the Amplify app, including its database and
  authentication backend
- **Data model:** designed around the Amplify Gen 2 model structure:
  - `Giveaway` — title, organizer, category, prize and prize value, how to
    enter, source URL (original post), draw time, winner and entry counts
  - `UserEntry` — one user's participation status for one giveaway
    (to confirm / entered / won / didn't win)
- The seed data shape in `src/data.js` mirrors this `Giveaway` / `UserEntry`
  design, so the frontend and the backend model stay in sync.

Keeping `Giveaway` (shared, public catalogue) separate from `UserEntry`
(personal status) is the core of the design: everyone sees the same radar,
but your participation status is yours.

## Run locally

```bash
npm install
npm run dev       # local dev server (Vite prints the URL, default http://localhost:5173)
npm run build     # production build into dist/
npm run preview   # preview the production build locally
```

## Deployment

The production site is deployed on AWS Amplify Hosting
(https://drawradar.amplify.app, `ap-southeast-2`) and connected to this
repository. To ship a change, push to `main`; Amplify automatically rebuilds
(`npm run build`) and redeploys. No manual upload step is needed.

## Data notes

- **Real giveaways** are aggregated with their source link to the original
  post; always check the original post for the official rules, eligibility,
  and deadlines.
- **Sample data** used for demonstration is clearly labeled with a `SAMPLE`
  badge in the UI and marked `sample: true` in `src/data.js`. Sample entries
  are modeled on real giveaway structures but are not live campaigns.
- **Privacy:** the giveaway catalogue contains no personal participation
  data. Your entry status (to confirm / entered / won / didn't win) is
  personal to you and is not part of the public listing data. DrawRadar does
  not enter giveaways for you and does not need your social-platform
  credentials.

## Hackathon information

- **Event:** AWS Amplify Your Ideas hackathon
- **Category:** Daily Life Enhancement
- **Submission deadline:** 2027-01-15
- **Prize pool:** US$100,000 total — five categories, each with a US$15,000
  winner prize and a US$5,000 runner-up prize
- **Live demo:** https://drawradar.amplify.app
- **Repository:** https://github.com/Enjoy-1006/drawradar
- **Article:** see `ARTICLE.md` · **Demo video script:** see
  `VIDEO_SCRIPT.md` · **Subtitles:** see `VIDEO_SUBTITLES.srt`

## License

MIT
