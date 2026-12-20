# DrawRadar — Submission Pack (AWS Amplify Your Ideas)

> Copy-paste ready. Deadline: **January 15, 2027, 11:59 PM PT** (北京时间 1月16日下午约15:59). Submit early; do not wait for the deadline.
> Hackathon page: https://builder.aws.com/build/hackathons/f6996585-e410-3e91-911c-cffaf779e7ae

## ✅ Gaps fixed 2026-12-20 (one item still needs joy)
1. **Video disclosure: FIXED.** Re-rendered `DrawRadar-demo.mp4` (2:32, <3:00)
   opens with spoken line "This is DrawRadar, built for the AWS Amplify Your
   Ideas Competition." plus burned-in subtitle; `VIDEO_SUBTITLES.srt` updated
   (31 cues). Old cut kept as `DrawRadar-demo-v1.mp4`. Description hashtag
   #AWSAmplifyCompetition is first line of upload text below.
2. **Article sections: FIXED.** `ARTICLE.md` now 1,520 words with explicit
   sections: overview, problem/why it matters, "aha" moment, tip + community
   resource, what I learned / would do differently, and running cost
   (Amplify free tier, expected $0/month at current scale — verify in AWS
   billing console before publishing).
3. **Agent Toolkit proof: PENDING joy.** AWS CLI 2.44.5 installed and
   `aws agent-toolkit add-skill --skill-name aws-amplify` attempted here;
   Toolkit does not detect this machine's agent and the sandbox cannot reach
   the AWS endpoint, so the skill is NOT installed yet. See
   `TOOLKIT_PROOF.md` for the honest record and joy's shortest steps.
   Do not claim proof until completed.

## Fields (copy-paste)

**Project title**
```
DrawRadar — Never Miss a Free Giveaway
```

**Category tag (exactly one)**
```
#daily-life-enhancement
```

**Live app URL**
```
https://drawradar.amplify.app
```

**GitHub repository**
```
https://github.com/Enjoy-1006/drawradar
```

**Short description (1–2 sentences)**
```
DrawRadar collects free giveaways into one calm radar screen: what you can win, how to enter, when it draws, and whether you've entered yet — with live countdowns, category filters, one-tap links to the original post, and entry-status tracking. It never auto-enters for you; you review, confirm, and enter yourself.
```

**Long description**
```
Every day, Joy hunts for free giveaways — a flagship phone, a cash pool split among sixty winners, coffee vouchers for ten followers. Entry takes thirty seconds. The hard part was never entering; it was timing, scatter, and links that refuse to open. Giveaways are buried in social feeds, draw times pass unnoticed, and mirror links often won't open inside the app at all.

DrawRadar fixes that loop. Real giveaways are collected into one screen with prize, organizer, entry requirements, winner/entry counts, and a live countdown; draws within 48 hours are highlighted. Sort by draw time, prize value, or best odds; filter across ten categories (Digital, Food & Drink, Beauty, Travel, Shows & Tickets, Gaming, Home, Gift Cards, Sports, Pets); search titles, organizers, and prizes. One tap jumps to the original post, one tap copies the link as a fallback. Your status moves from "to confirm" to "entered" to "won / didn't win," so nothing is entered twice and no result goes unchecked.

Ethics is a principle, not a toggle: DrawRadar never auto-enters on a user's behalf, because automation risks accounts being flagged and prizes disqualified. It collects, organizes, sorts, and reminds; the human confirms and enters.

Built with React 18 + Vite, deployed on AWS Amplify Hosting (Sydney, ap-southeast-2) with database and authentication backend; pushing to main auto-redeploys. Data follows the Amplify Gen 2 Giveaway / UserEntry model design. Interface is bilingual (English/Chinese). Sample entries are clearly labeled SAMPLE; real entries link to their source post and official rules.
```

**Article**
- Full text: `ARTICLE.md` in this repo (1,520 words) — publish on AWS Builder Center (all required sections included), then paste the Builder Center article URL into the submission.
- Article title: `DrawRadar: A Radar for Free Giveaways, Because I Kept Missing Them by Hours`

**Demo video**
- File: `~/workspace/drawradar/DrawRadar-demo.mp4` (2:32, 1080p, opens with verbal competition mention,, English narration + burned-in subtitles)
- Must be uploaded **publicly** to YouTube, Vimeo, Facebook Video, or Youku; paste the link in the submission. Youku is the easiest from mainland China; YouTube/Vimeo also accepted if accessible.
- Video title:
```
DrawRadar Demo — AWS Amplify Your Ideas Competition
```
- Video description (hashtag MUST be at the beginning):
```
#AWSAmplifyCompetition
DrawRadar — never miss a free giveaway. Live app: https://drawradar.amplify.app · Code: https://github.com/Enjoy-1006/drawradar · Category: Daily Life Enhancement. Built with React + Vite on AWS Amplify Hosting (Sydney) with database and authentication backend.
```

**Tags**
```
#daily-life-enhancement #aws-amplify #react #vite #giveaways #productivity
```

## Submission checklist

- [x] Video re-rendered with verbal competition mention (2:32); still to upload public (Youku/YouTube/Vimeo/Facebook); description starts with #AWSAmplifyCompetition
- [x] Article completed (aha / tip / lessons / cost); still to publish on Builder Center
- [ ] Agent Toolkit Amplify skill proof — joy to complete per TOOLKIT_PROOF.md
- [ ] Live URL opens: https://drawradar.amplify.app (must stay live through judging)
- [ ] Repo public with README: https://github.com/Enjoy-1006/drawradar
- [ ] Project created in Builder Center with #daily-life-enhancement tag, all links pasted, submitted before Jan 15, 2027 11:59 PM PT
