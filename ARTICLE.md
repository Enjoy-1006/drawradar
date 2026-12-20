# DrawRadar: A Radar for Free Giveaways, Because I Kept Missing Them by Hours

**Category: Daily Life Enhancement**
**Live demo:** https://drawradar.amplify.app
**Repository:** https://github.com/Enjoy-1006/drawradar

## The problem: a small daily joy, buried by feeds

Every day, Joy hunts for free giveaways — the cheerful corner of social
media where brands and creators give things away for a follow, a like, or a
repost. A flagship phone. A cash pool split among sixty winners. Coffee
vouchers for ten followers. Entry costs thirty seconds: a tiny, genuine
moment of hope, for free.

The problem was never willingness. The problem was timing, scatter, and links
that refuse to open.

Giveaways are scattered across platforms such as Weibo, inside feeds designed
to bury yesterday's posts. One published on Tuesday might draw on Sunday
night, or close the same evening — and the draw time is often the only
deadline you get. Joy checks daily, digital gadgets and food first, but happy
to glance at everything else. Even so, a good giveaway could surface hours
after its draw, because no feed showed it in time.

Then there is the link problem, the one that turned frustration into a
product. A `sina.cn` mirror link may not be findable or openable inside the
Weibo app at all: you paste it in, search, and get nothing. So finding a
giveaway did not mean being able to enter it. Joy would fumble with a link
that would not jump to the original post, and by the time it opened — if it
opened — the draw was over. Missing a free prize over a link format is a
tiny, preventable loss. DrawRadar exists to prevent it.

## The solution: one calm screen for a scattered habit

DrawRadar collects free giveaways into a single radar screen and answers the
four questions that actually matter: What can I win? What does entry require?
When does it draw? And have I entered yet?

Every card shows the prize and value, organizer, winner and entry counts,
and a live countdown. Draws closing within forty-eight hours are highlighted,
because urgency should be visible, not discovered too late. Real giveaways
carry their source link back to the original post and its official rules;
sample entries are clearly labeled SAMPLE, so demo data is never mistaken for
a live campaign.

Sorting is where the product earns its name: by draw time when you are in a
hurry, by prize value when you are dreaming big, or by best odds when you are
being strategic — a small voucher with three winners can beat a phone with
one winner and tens of thousands of entries. Ten category filters — Digital,
Food & Drink, Beauty, Travel, Shows & Tickets, Gaming, Home, Gift Cards,
Sports, and Pets — match how people hunt: Joy starts with gadgets and food,
then browses the rest. Search covers titles, organizers, and prizes, and
opening a card shows exactly how to enter.

Two decisions came from real frustration. First, links: one tap jumps to the
original post, and one tap copies the link as a fallback for in-app browsers
that block deep links. Second, ethics — a principle, not a feature toggle.
Auto-entering on a user's behalf would be easy, and wrong: it risks accounts
being flagged and prizes disqualified. So DrawRadar never enters for you. It
collects, organizes, sorts, and reminds; you review, confirm, and enter
yourself. Your status moves from "to confirm" to "entered" to "won" or
"didn't win," so nothing is entered twice and no result goes unchecked. The
interface is bilingual, English and Chinese, because giveaway culture is
local but the habit is universal.

## How it was built with AWS Amplify

DrawRadar is a React 18 front end built with Vite, deployed on AWS Amplify
Hosting in the Sydney region (ap-southeast-2), including its database and
authentication backend. The live site is at https://drawradar.amplify.app and
the source is at https://github.com/Enjoy-1006/drawradar.

Amplify Hosting is connected to the GitHub repository, so pushing to `main`
automatically rebuilds and redeploys the site — no manual upload, no stale
build in production. For time-sensitive data, that matters: a fix ships with
a push.

The data structure follows the Amplify Gen 2 model design from day one. A
`Giveaway` model holds each campaign — title, organizer, category, prize and
value, how to enter, source link, draw time, and winner and entry counts. A
`UserEntry` model holds each person's status: to confirm, entered, won, or
did not win. Separating them makes the core promise work: the catalogue is
shared and public, while participation status is personal, backed by
authentication; the database keeps the radar current without a new build for
every giveaway.

## Try it

Open https://drawradar.amplify.app, filter to Digital or Food & Drink, and
sort by draw time: highlighted cards draw within forty-eight hours. Tap one,
jump to the original post, and mark yourself entered. That loop — find,
check, enter, track — is the whole product.

## Future plans

Next, I want to improve the two moments that still hurt: discovery and draw
night. That means broadening the collection of real giveaways, each tied to
its source link and official rules, plus a draw-night summary — what you
entered, what has drawn, what to check — instead of refreshing feeds post by
post. I also want reminders tuned to the forty-eight-hour window the
interface already highlights. The principle stays fixed: collect and
organize, let the user confirm, never auto-enter.

Free giveaways will never make anyone rich; a repost is worth a few cents
and a moment of hope. But that moment is real, and Joy still checks daily.
Now the hunt takes two minutes, urgent draws announce themselves, links
open, and the only draw-night question is the fun one: did we win?

DrawRadar. Never miss a free giveaway again.

---

*Word count: 949 words (excluding this line, counted with `wc -w`).*
