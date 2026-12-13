# Social accounts — Paly

Paste-ready setup for each platform, plus the art to upload. Companion to
[`tiktok-hooks.md`](tiktok-hooks.md) (what to post) and
[`linkedin-page.md`](linkedin-page.md) (the LinkedIn page in full).

Art is built by `app-store-screenshots/social-source/`:

```
powershell -ExecutionPolicy Bypass -File app-store-screenshots/social-source/export.ps1
```

| File                           | Size        | Used for                          |
| ------------------------------ | ----------- | --------------------------------- |
| `social/avatar.png`            | 1024 × 1024 | Every platform. All of them crop to a circle, so the icon is inset to 74% on brand blue — the mask cuts only the blue. |
| `social/x-header.png`          | 1500 × 500  | X profile header                  |
| `social/linkedin-banner.png`   | 1128 × 191  | LinkedIn company page cover       |
| `social/youtube-art.png`       | 2560 × 1440 | YouTube channel art. Phones show only the centre 1546 × 423, so the lockup lives there. |

---

## Handle

Use the same handle everywhere so the name is searchable once.

**`palystudy`** — first choice. Matches the domain and avoids the collision
noted in `linkedin-page.md`: "Paly" is the long-standing nickname for Palo
Alto High School, so the bare word competes with a school for every search.

Fallbacks, in order: `paly.study` (TikTok and Instagram allow dots, X does
not), `getpaly`, `palyapp`.

Check all platforms before claiming any of them — a handle that is free on
three and taken on the fourth is worse than a second choice that is free on
all four.

---

## Register

From `tiktok-hooks.md`, and worth repeating because it decides the bio:

> The account should read like a student who made something, not a company.

So TikTok and Instagram are lowercase and conversational. X and LinkedIn are
sentence case — different audience, mostly other builders.

---

## TikTok — priority 1

| Field    | Value                                                |
| -------- | ---------------------------------------------------- |
| Handle   | `@palystudy`                                          |
| Name     | `paly`                                                |
| Avatar   | `social/avatar.png`                                   |
| Link     | App Store URL (TikTok allows a bio link at 1k followers; until then put it in the pinned comment and say the name out loud) |

Bio, 80 char limit — this is 62:

```
your lectures, texted back to you · free on iPhone
```

---

## Instagram — priority 2

Reels are a straight cross-post from TikTok. Export without the TikTok
watermark or reach is throttled.

| Field  | Value                 |
| ------ | --------------------- |
| Handle | `@palystudy`          |
| Name   | `Paly · study by text`|
| Avatar | `social/avatar.png`   |
| Link   | App Store URL         |

Bio, 150 char limit — this is 118:

```
your lectures, texted back to you
upload your slides once — paly texts you one idea a day
free on iPhone ↓
```

---

## YouTube — priority 3

Shorts are the third home for the same vertical video. The channel also
becomes the place to host the App Preview video when there is one.

| Field       | Value                   |
| ----------- | ----------------------- |
| Handle      | `@palystudy`            |
| Name        | `Paly`                  |
| Avatar      | `social/avatar.png`     |
| Channel art | `social/youtube-art.png`|

Description:

```
Paly turns the lecture slides you already have into a week of studying you'll actually do.

Upload a deck once. Paly breaks it into small daily study prompts and texts them to you across the days between classes, while the material is still fresh. Reply to any of them with a question and it answers from your own slides.

Free on iPhone.
```

---

## X — priority 4

Low reach with students, useful for build-in-public. Cheap to maintain
because the posts are the same clips.

| Field  | Value                     |
| ------ | ------------------------- |
| Handle | `@palystudy`              |
| Name   | `Paly`                    |
| Avatar | `social/avatar.png`       |
| Header | `social/x-header.png`     |

Bio, 160 char limit — this is 119:

```
Your lectures, texted back to you. Upload a deck once; Paly texts you one idea a day between classes. Free on iPhone.
```

---

## LinkedIn — priority 5

Full copy is in [`linkedin-page.md`](linkedin-page.md). Cover image is
`social/linkedin-banner.png`. This page is for the founder narrative, not
user acquisition — no student has ever found a study app on LinkedIn.

---

## Reddit — not a page, but the highest-intent channel

No profile art needed and no account branding. Reddit converts better than
any of the above for this product, and bans you fastest if you treat it as a
billboard.

Subreddits where the problem is discussed daily: r/GetStudying,
r/college, r/studytips, r/premed, r/NCLEX, r/lawschool, r/gradschool,
r/ADHD (study-habit threads specifically).

Rules that keep the account alive:

- Comment for two weeks before posting anything. Answer study-habit
  questions with actual advice and no link.
- When you do mention it, say you built it. "I made this because I kept
  cramming" is allowed almost everywhere; a bare link is not.
- Read each subreddit's self-promotion rule first. Several require a flair
  or restrict promo to one weekly thread.
- One subreddit at a time. The same post across six at once is the single
  most reliable way to get site-wide shadowbanned.

---

## Status, 13 December 2026

**`@palystudy` was free on both** TikTok and Instagram and is claimed on
each. Avatar and bio are set on both; verified live.

Still open:

- **Instagram display name.** Instagram no longer exposes Name on the web
  Edit profile screen — it and the bio links are mobile-app only. Set it to
  `Paly · study by text` in the app.
- ~~Professional account.~~ **Instagram is a Business profile.** Category
  Education, label hidden, so the profile keeps the student-made register
  rather than reading as a company. No contact email, phone or address is
  published, and it is not connected to a Facebook Page.
- **TikTok stays a personal account** — deliberately, see below. Its
  analytics are reachable anyway through Business Suite on the web.

### The music tradeoff

Both platforms cut the sound library for Business accounts, because the
mainstream catalogue is licensed for personal, non-commercial use:

- **TikTok Business accounts** are limited to the Commercial Music
  Library — no trending sounds. On a TikTok-first plan where trending
  audio is a large part of how a clip travels, that is a severe cost, and
  larger than the bio link a Business account unlocks. The link arrives
  free at 1,000 followers; a trending sound cannot be bought back. **So
  TikTok is not to be switched to Business.**
- **Instagram Business accounts** are capped the same way, to a commercial
  catalogue plus Meta's royalty-free Sound Collection. Creator accounts
  keep the full library and the same Insights. Instagram is on **Business
  anyway**, as a deliberate choice — so expect the Reels sound picker to
  be thinner than TikTok's, and plan audio on TikTok first.
- **The TikTok account is recycled.** It carries 8 videos and 26 followers
  from whatever it was before, and they are unrelated to Paly. The followers
  are a free head start; the videos are the first thing a visitor sees.
  Decide whether to delete them before posting.
- **Facebook Page is not created yet.** facebook.com browses as the
  *Equippd* Page, and a Page cannot be created from inside another Page;
  reaching the personal profile goes through "Switch account", which logs
  the session out. The way through is **Meta Business Suite**, which does
  offer Create a new Facebook Page — but it attaches the Page to whichever
  business portfolio is selected, and the only existing ones are
  *art4tomorrow* and *binblastservices*. Anyone with full control of that
  portfolio would then be able to manage Paly's Page.

  So a **Paly portfolio** comes first. That form needs a legal first and
  last name, a business email, and agreement to Meta's Commercial Terms on
  behalf of the business — all of which are the owner's to give. Once the
  portfolio exists, the Page itself is: name `Paly`, category `Education`,
  bio `your lectures, texted back to you - free on iPhone`.

  Consider naming the portfolio after the legal entity (Logical
  Enterprises, LLC — the App Store entity) rather than the product, if it
  may ever hold more than one app. Low priority either way; see the
  Facebook note in `content-calendar.md` for why a Page earns little.

## Before any of this goes live

1. ~~`paly.study` says "Coming to the App Store."~~ **Fixed in `8bac797`**
   and deployed — `APP_STORE_URL` now defaults to the real listing in
   `landing/src/config.ts` rather than to an unset env var.

2. **The onboarding fix in `83626e8` is committed but not shipped.** Of 12
   users, 9 created a class and 2 ever uploaded material. Until 1.1 is out,
   new installs hit the same dead end. This is the one that still costs more
   reach than any posting schedule can make back.
