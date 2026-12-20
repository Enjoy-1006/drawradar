# I Built a Radar for Free Giveaways, Because I Kept Missing Them by Hours

Every morning, my friend Joy does something that sounds trivial and turns out to be
surprisingly hard: hunting for free giveaways. Not gambling, not coupon clipping —
the cheerful corner of social media where brands and creators give things away for a
follow, a like, or a repost. A flagship phone. Sixty cash prizes. Coffee vouchers
for ten followers. Entry costs nothing but thirty seconds.

The problem was never willingness. The problem was timing and chaos.

Giveaways live inside feeds designed to bury them. A post published on Tuesday might
draw on Sunday night, or it might close in six hours — the deadline is often not even
stated, only the draw time. Links copied from a desktop browser don't open properly
inside the mobile app, so even finding a giveaway didn't mean being able to enter it.
Joy would discover a great prize, fumble with a link that wouldn't jump, and by the
time the post finally opened, the draw was over. One morning, two cash giveaways were
drawing that same evening, and the entry links simply refused to work in the in-app
browser. That was the moment the idea stopped being "someone should fix this" and
became a product: **DrawRadar**.

DrawRadar is a single calm screen for a scattered habit. It collects free giveaways
from across social platforms and answers the four questions that actually matter:
What can I win? What does entry require? When does it draw? And have I entered yet?
Every card shows the prize and its value, the organizer, how many people have
entered, how many winners there will be, and a live countdown to the draw. Draws
closing within forty-eight hours glow pink, because urgency should be visible, not
discovered too late.

Sorting is where the product earns its name. You can sort by draw time when you're
in a hurry, by prize value when you're dreaming big, or by best odds when you're
being strategic — a ¥20 voucher with three winners and five thousand entries is
often a smarter thirty seconds than a phone with one winner and ninety-six thousand
entries. Category filters (digital, food and drink, beauty, travel, gaming, gift
cards, and more) reflect how people actually hunt: Joy cares about gadgets and food
first, but will happily glance at everything else. Search covers titles, organizers,
and prizes, because sometimes you remember "that earbuds one" and nothing else.

Two design decisions came directly from real frustration. First, links. Desktop
share links and news-mirror URLs often fail inside mobile apps, so DrawRadar
normalizes every entry link to the mobile post format that opens directly in the
app, and offers one-tap copying as a fallback for in-app browsers that block deep
links. Second, ethics. It would be easy to auto-enter giveaways on a user's behalf —
and it would get accounts flagged and prizes disqualified, because platforms
prohibit automated entry. DrawRadar deliberately never enters for you. It finds,
sorts, reminds, and tracks; you tap confirm and enter yourself. Your status moves
from "to confirm" to "entered" to "won" or "didn't win," and the radar remembers, so
nothing is entered twice and no result goes unchecked. On draw night, instead of
refreshing feeds, you get one summary: here's what you entered, here's what happened.

The current build is a React and Vite front end with bilingual English and Chinese
UI, because giveaway culture is deeply local but the habit is universal. The data
model was designed from day one for AWS Amplify Gen 2: Cognito Auth so entry status
syncs across devices, AppSync and DynamoDB behind `Giveaway` and `UserEntry`
models, Amplify Hosting for the public site, and a scheduled daily ingestion job
that collects new public giveaways, deduplicates them by post ID, and normalizes
their links before they ever reach your screen. The free tier comfortably covers a
personal-scale radar, which matters for a product whose entire promise is "free."

What I love about DrawRadar is that it respects a small joy. Free giveaways will
never make anyone rich — the expected value of a repost is a few cents and a moment
of hope. But that moment is real, and missing it because a link wouldn't open or a
deadline hid inside a feed feels like a tiny, preventable loss. Joy still checks the
radar every morning. The difference is that now the hunt takes two minutes, the
urgent draws announce themselves, and on Sunday night, when sixty cash prizes are
drawn, the only question left is the fun one: did we win?

DrawRadar. Never miss a free giveaway again.
