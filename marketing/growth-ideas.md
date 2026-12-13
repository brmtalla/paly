# Growth ideas — Paly

Written December 2026, against the state of things then: 12 users lifetime,
1 active in the last 14 days, 2 who ever uploaded material. Companion to
`tiktok-hooks.md` (what to post) and `social-accounts.md` (where). This file
is the part those two assume: what to do that isn't posting.

---

## The reframe

At 12 users this is not a reach problem. Reach multiplies whatever the
funnel already does, and right now the funnel converts 17% of signups into
someone who has given Paly a single file to work with. Ten thousand views
against that returns roughly nothing, and worse, it burns the one-time
attention of everyone who sees it.

Everything below is ordered by leverage, not by effort.

---

## 1. The demo is the marketing object, not the app

`landing/src/components/Demo.tsx` already does something no competitor can:

> Upload any lecture PDF and enter your number. Paly texts you back a
> synthesis of it — once, free, no account needed.

That is the entire pitch, proven on the visitor's own material, in under a
minute, with no install and no account. It is currently a section two
scrolls down a page, reachable from a nav link called "Try the demo".

- **Point every CTA at the demo, not the App Store.** The store asks for an
  install before any proof. The demo gives proof and then asks. For cold
  social traffic that ordering is worth multiples.
- **Give it its own URL** — `paly.study/try` — so a link in a bio, a comment
  or a flyer QR lands on the thing itself with nothing above it.
- **It captures a phone number**, which is a channel you own outright. A
  follower is rented from an algorithm; a number you can text (with consent,
  and with a real opt-out) is not. Treat the demo as list-building that
  happens to also be a demo.
- The strongest version of the funnel is: see a clip → upload your actual
  lecture → get a real text about your actual class → install. Nothing in
  that chain requires trusting a claim.

## 2. Make the texts worth screenshotting

Paly's messages arrive in the one app where students already screenshot
things and forward them to friends. That is a distribution surface no other
study app has, and it is currently unused.

- **A weekly receipt text.** "4 days studied · 9 chunks · your best week since
  September." Spotify Wrapped works because it is a shareable artifact, not
  because it is a feature. Paly can ship one every Sunday, in Messages, where
  sharing is one long-press away.
- Design it to be screenshotted: self-contained, no app context needed to
  understand it, and carrying the name once.

This is product work with a marketing payoff, not a free tactic — worth
being clear about that before it gets scheduled like a post.

## 3. Study-buddy threads

Referral built out of the mechanic instead of bolted onto it.

- Let a student add one friend to a class. Both get the same chunks; the
  streak is shared.
- **The invite is a text**, which is the product's native object. No invite
  screen, no referral code, no reward loop to design.
- It also treats the real problem. Nobody fails to review because they lack
  information. They fail because nothing notices when they skip. A second
  person notices.

## 4. One course, not a hundred schools

Forty users inside one organic chemistry section is a phenomenon students
talk about. Forty users spread across forty schools is noise that churns.

- Pick one course at one school you can physically reach.
- Density is the mechanism: the users become the marketing to each other,
  and you get to watch people use it and find out why they stop.
- This does not scale, which is the point. It is the only way to learn
  something at this stage, and the learning is worth more than the installs.

## 5. Course group chats and TAs, not influencers

Students already aggregate. Not on brand accounts — in the GroupMe or
Discord for a specific 200-person course, which is where exam panic actually
happens.

- One mention there by a real classmate beats a large view count, because it
  arrives with trust attached and at the moment of need.
- **TAs are the highest-leverage single conversation available.** A TA who
  mentions it to their section reaches hundreds of exactly the right people.
- The pitch to a TA is not "AI study app". It is: *your students turn up
  having already seen the material twice.* That is their problem, not yours.
- Same for pre-med societies, nursing cohorts, pre-law groups — they have
  mailing lists and officers who need to bring members something useful.
  Nursing and pre-med carry the highest pain and the clearest willingness to
  pay for Pro.

## 6. Stop competing in "study app"

"AI study app" is the most crowded shelf on the App Store, and Quizlet, Anki
and Notion own it. Paly loses that comparison on features and wins a
different one outright.

- The competitor is not Quizlet. It is the student's own procrastination.
- Position against *starting*, not against learning faster. "Study without
  cramming" already says this — the listing then undercuts it with "Your AI
  Study Companion", which is a category label, not a claim.
- ASO follows from the positioning. The subtitle and keyword field should
  chase `study reminder`, `study habit`, `exam prep`, `spaced repetition`,
  `revision` — intent words — rather than `AI` and `companion`, which every
  competitor also bids on and no student types.

## 7. The thread as static content

`tiktok-hooks.md` covers the thread on video. It also works as a still, which
is far cheaper to produce and lands on surfaces video doesn't.

- A screenshot of a real thread answering a real organic chemistry question
  is **useful on its own** — it teaches something whether or not you install
  anything. That is what gets saved and reposted.
- Course-tagged communities are already enormous: #orgchemtok, #nursingschool,
  r/premed. Content that answers the actual question and happens to show the
  product is welcome in places an ad is not.
- One real thread can be cut into a carousel, a still, a Reddit comment and a
  clip. The marginal cost after the first is zero.

---

## What not to do yet

- **Paid ads.** At this funnel the cost per retained user will be awful and
  you will not learn why. Ads are for scaling something that already works.
- **Influencers.** Same money, less learning, and the audience doesn't
  convert for utility apps at this price point.
- **Product Hunt.** Builders, not students. A one-day spike of the wrong
  people, and you only get the launch once — save it.
- **Opening all five social accounts at once.** Five accounts posted to
  irregularly reads worse than one posted to properly. Start with TikTok.

---

## The calendar matters more than usual

Study-app demand is seasonal and the curve is steep. The acquisition window
is not exam season — by then habits are set and the student wants a
cram tool, which Paly deliberately is not. It is **the first two weeks of a
semester**, when syllabi drop and students are deciding how they will work.

Spring semester starts around **12–20 January**. That is the best window
until March.

What has to be true before it:

1. **1.1 shipped**, so new installs hit the onboarding that asks for material
   (`83626e8`) instead of the dead end that lost 7 of 9 users. Blocked on the
   EIN → Free Apps Agreement.
2. **The site pushed**, so the App Store link that has been missing since
   September is actually live.
3. **Ten or so posts already up**, so the account doesn't look abandoned to
   the first person who checks it. An empty account converts nothing.

Item 1 is the one with a dependency you don't control, which is the argument
for starting the EIN paperwork ahead of anything in this file.
