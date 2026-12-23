# Content calendar — Paly

A repeatable week, the art that already exists, and scripts for the parts
that have to be filmed. Companion to `tiktok-hooks.md` (hooks),
`social-accounts.md` (setup) and `growth-ideas.md` (everything that isn't
posting).

## On posting daily

At zero followers, sort every surface by who it reaches. This decides the
whole schedule and it is easy to get wrong:

**Algorithm-distributed — works with no audience.** TikTok FYP, Instagram
Reels, YouTube Shorts. These serve strangers. They are the only posting
that does anything right now.

**Borrowed-audience — works with no audience.** Reddit comments, course
group chats, replies under big study accounts, a conversation with a TA.
Someone else's audience, reached one at a time.

**Follower-gated — reaches nobody until followers exist.** Instagram
Stories, Facebook Page posts, X, LinkedIn. Stories are shown to the people
already following you, so at zero followers they go to zero people.
Organic Facebook Page reach is close to zero even *with* followers.

So the schedule is daily on the first two and almost nothing on the third:

| Surface          | Cadence now                                   |
| ---------------- | --------------------------------------------- |
| TikTok           | daily                                         |
| Reels            | daily (same clip, exported from the original) |
| Instagram feed   | 2–3 a week                                    |
| Borrowed audience| 20–30 min daily — comments, Reddit, group chats |
| Instagram Story  | **not yet.** Set up Highlights once, then leave it until a few hundred followers |
| Facebook Page    | daily, because it's free to queue — but expect nothing |

Stories become worth doing later — they are a retention surface, not a
discovery one. The one thing to do now is three or four **Highlights**
(What is Paly · How it works · Pricing · Setup), which sit on the profile
for anyone who arrives from a Reel. That's a one-off afternoon, not a
daily task.

The thing that kills solo accounts is not low frequency, it's a gap. Four a
week forever beats daily for nine days and then nothing.

---

## What's already rendered

`app-store-screenshots/posts/`, rebuilt with:

```
powershell -ExecutionPolicy Bypass -File app-store-screenshots/posts-source/export.ps1
```

| File | Size | Use |
| ---- | ---- | --- |
| `carousel-a-lecture-1..5` | 1080×1350 | IG/FB carousel — the transformation |
| `carousel-b-deadline-1..5` | 1080×1350 | IG/FB carousel — the insight. The one most likely to travel |
| `carousel-c-habits-1..5` | 1080×1350 | IG/FB carousel — value first, light theme. The one people save |
| `quote-tuesday`, `quote-night-before`, `quote-notes-text-me` | 1080×1350 | Single posts, Story reposts, Reddit/X images |
| `vertical-notes-text-me`, `vertical-47-slides`, `vertical-no-deadline` | 1080×1920 | Stories and Reel covers only — not TikTok photo posts (see below) |
| `explainer-d-forgetting-curve-1..8` | feed + tall | Ebbinghaus 1885, spacing, then the app |
| `explainer-e-rereading-1..8` | feed + tall | Roediger & Karpicke 2006: re-reading vs recall |
| `explainer-f-leitner-box-1..8` | feed + tall | the 1972 Leitner box, 1885 → now timeline |
| `explainer-g-how-it-works-1..8` | feed + tall | six steps from upload to quiz, one app screen each |
| `explainer-h-interleaving-1..8` | feed + tall | mixed practice felt worse, scored ~3× higher a week later |
| `explainer-i-generation-1..8` | feed + tall | the generation effect: you remember what you make |
| `explainer-j-review-gap-1..8` | feed + tall | how far apart to space reviews for a given exam date |
| `explainer-k-habit-66-days-1..8` | feed + tall | Lally 2010: a median of 66 days, not 21 |
| `explainer-l-fresh-start-1..8` | feed + tall | the fresh-start effect, and why it fades by week 3 |
| `explainer-m-week-one-1..8` | feed + tall | five week-1 jobs so week 7 isn't a cram |

The explainers come from `posts-source/explainers.html` and
`export-explainers.ps1` (`-Only e` for one set, `-Slides e1,f6` for single
slides). Each has a fact or study as the hook, a chart or diagram, real app
screens, and a closing card. Feed is 1080×1350 and goes on every platform,
TikTok included. Tall (1080×1920) is for Stories only: on a TikTok photo
post the caption, buttons and sound bar sit over the top and bottom of a
9:16 slide and cover the text. This is the format to keep making: every
carousel should teach something and show the app.

Headless Edge sometimes paints a dark navy band or box over the bottom of a
slide. Check the bottom rows of every PNG before uploading and re-render any
that have it.

**Video is not in here.** The reels have to be filmed — scripts below. They
are all screen recordings or a phone on a desk; none need editing beyond
trimming.

---

## The repeatable week

| Day | TikTok / Reels | Instagram feed | Borrowed audience, 20–30 min |
| --- | -------------- | -------------- | ---------------------------- |
| Mon | Reel 1 — the thread arriving | Carousel B (insight) | r/GetStudying — answer three questions, no link |
| Tue | Reel 2 — upload to texts in 15s | — | Reply under five big study-account posts |
| Wed | Reel 3 — talking head, the deadline argument | Quote card | r/college or r/premed — same rules |
| Thu | Reel 4 — texting a question back | Carousel C (habits) | One course group chat; one TA email |
| Fri | Reel 5 — the Messages list scroll | — | Reply to every comment you got this week |
| Sat | Repost best performer of the week | — | r/studytips |
| Sun | Reel 6 — week in review | Carousel A (transformation) | Plan next week's three clips |

Rotate the carousels; they do not need to be new every week. A post that
worked gets reposted in six weeks to an audience that mostly didn't see it.

---

## Reel scripts

New, not in `tiktok-hooks.md` — that file has hooks and single shots, these
are full cuts. All vertical, all under 20 seconds, no music unless it fits.

### 1 — the thread arriving (strongest, lead with it)
- 0–2s: lock screen, a Paly text lands. Caption on screen: `my notes text me now`
- 2–6s: tap in, scroll the thread. Let the real text be readable.
- 6–12s: scroll up through three previous days.
- 12–15s: hard cut to black, `Paly. free on iPhone.`
- Say the name out loud once.

### 2 — upload to texts, no cuts
- 0–2s: a dense lecture slide on screen. `this is 47 slides`
- 2–8s: screen record the upload. Do not speed it up — real time is the proof.
- 8–14s: the chunks appear. Scroll them.
- 14–18s: the first text arrives.
- Caption: `took longer to film than to set up`

### 3 — the deadline argument (talking head, no edit)
- Straight to camera, one take, no cuts: "Reviewing is the only thing in
  school with no deadline. Essays have one. Problem sets have one. Review
  doesn't. So it loses to all of them, every week, and then you're in the
  library at 1am." Beat. "That's not a discipline problem."
- This is the one that gets stitched. Leave space at the end for it.

### 4 — texting a question back
- 0–3s: a study text on screen. `watch this`
- 3–7s: type a real question into the thread.
- 7–12s: the answer comes back. Show it pulling from the actual slide.
- 12–15s: `it only knows my lectures. that's the point.`

### 5 — the Messages list
- 0–4s: scroll your actual Messages list past real friends' threads
  (blur the names), stop on Paly.
- 4–8s: `no because why is my study app in here`
- 8–14s: open it, show the day's chunk.

### 6 — week in review
- Screen record the weekly streak/receipt.
- `4 days. I did not plan any of them.`

### 7 — the 1am bit (b-roll, moodier)
- Library or desk at night, laptop glow, visible panic.
- Text on screen: `two weeks of nothing, then this`
- Cut to a calm morning shot, phone with a text on it: `or that`

### 8 — one slide, one idea
- Split screen: a dense slide on the left, the Paly text on the right.
- No voiceover. Let the contrast do it.
- `my professor's slide. paly's version.`

---

## Caption bank

The caption is a second hook, not a description. Both have to work alone.

- `the gap between "I should review" and actually reviewing is the entire problem`
- `not a study app. a thing that texts you.`
- `I built this because I kept cramming and I was tired of pretending I wouldn't`
- `comment your major and I'll tell you if it works for it`
- `free, iPhone, link in bio — but honestly just search Paly`
- `tell me you cram without telling me you cram`
- `the slides are already on canvas. that was never the problem.`

Rules that still apply from `tiktok-hooks.md`: don't say "AI" in the hook,
raw beats polished, and reply to every comment for the first month.

---

## Platform notes

**TikTok.** Daily. Photo posts count — use the 4:5 feed files on a day you
didn't film, never the `vertical-*` ones. Bio link only unlocks at 1k followers; until
then pin a comment with the name and say it out loud.

**Instagram.** Reels are a straight cross-post, but export from the original
file rather than downloading from TikTok — the watermark throttles reach.
Feed carousels 2–3 a week. First slide has to work as a thumbnail with no
context.

**Facebook.** The Page is linked to Instagram, but that does **not** make
scheduled posts cross-post — see the capability table below. Organic Page
reach is in the low single-digit percentages even with an established
following, so nothing here is expected to do anything. It earns its slot
only because queuing a post costs a minute and the art already exists.
Parents of students are a genuine audience for this product, but reaching
them on Facebook means paying, which is for later.

**Reddit.** Covered in `growth-ideas.md`. Quote cards and thread screenshots
work there as images, but only inside a comment that was useful first.

---

## What's queued right now

Scheduled 14 Dec 2026, all at **5:00 PM Eastern**, one a day per surface.
Nothing here has been published yet.

| Date | TikTok | Instagram | Facebook Page |
| ---- | ------ | --------- | ------------- |
| Mon 14 Dec | — | carousel B (deadline) | carousel B (deadline) |
| Tue 15 Dec | carousel B (deadline) ♫ *snowfall* (Øneheart & reidenshi) | carousel C (habits) | carousel C (habits) |
| Wed 16 Dec | explainer D (forgetting curve) ♫ *Gymnopédie No.1* (Erik Satie) | carousel A (lecture) | carousel A (lecture) |
| Thu 17 Dec | carousel C (habits) ♫ *Aesthetic* (Tollan Kim) | `quote-notes-text-me` | `quote-notes-text-me` |
| Fri 18 Dec | `quote-notes-text-me` ♫ *Sunroof* (Nicky Youre & hey daisy) | `quote-night-before` | `quote-night-before` |
| Sat 19 Dec | carousel A (lecture) ♫ *Monkeys Spinning Monkeys* (Kevin MacLeod) | `quote-tuesday` | `quote-tuesday` |
| Sun 20 Dec | explainer E (re-reading) ♫ *Good Luck, Babe!* (Chappell Roan) | explainer D (forgetting curve) | explainer D (forgetting curve) |
| Mon 21 Dec | `quote-tuesday` ♫ *So Fresh, So Clean* (Outkast) | explainer E (re-reading) | explainer E (re-reading) |
| Tue 22 Dec | `quote-night-before` ♫ *Oh No* (Kreepa) | explainer F (Leitner box) | explainer F (Leitner box) |
| Wed 23 Dec | explainer F (Leitner box) ♫ *Snowman* (Sia) | explainer G (how it works) | explainer G (how it works) |
| Thu 24 Dec | explainer G (how it works) ♫ *Lovely Day* (Bill Withers) | explainer H (interleaving) | explainer H (interleaving) |

### Winter break, 24 Dec – 3 Jan

Scheduled 21 Dec 2026, all at **5:00 PM Eastern**. Instagram and Facebook
alternate carousels and the explainer reels (`marketing/reels/ig-fb/`,
music baked in). Reel M is spare on Instagram and Facebook.

| Date | TikTok | Instagram + Facebook |
| ---- | ------ | -------------------- |
| Thu 24 Dec | explainer G (above) | explainer H (interleaving) |
| Fri 25 Dec | explainer H (interleaving) ♫ *All I Want for Christmas Is You* (Mariah Carey) | explainer I (generation) |
| Sat 26 Dec | explainer I (generation) ♫ *Espresso* (Sabrina Carpenter) | explainer J (review gap) |
| Sun 27 Dec | explainer J (review gap) ♫ *Pink + White* (Frank Ocean) | reel H |
| Mon 28 Dec | explainer K (66 days) ♫ *Good Days* (SZA) | reel I |
| Tue 29 Dec | explainer L (fresh start) ♫ *New Year's Day* (Taylor Swift) | reel J |
| Wed 30 Dec | explainer M (week one) ♫ *Here Comes The Sun – 2019 Mix* (The Beatles) | explainer K (66 days) |
| Thu 31 Dec | reel L (fresh start) ♫ *Celebration* (Kool & The Gang) | reel K |
| Fri 1 Jan | reel K (66 days) ♫ *Feeling Good* (Michael Bublé) | explainer L (fresh start) |
| Sat 2 Jan | reel M (week one) ♫ *Eye of the Tiger* (Survivor) | reel L |
| Sun 3 Jan | *queue on or after 24 Dec* | explainer M (week one) |

TikTok 25 Dec – 2 Jan was scheduled 22–23 Dec, once the browser's TikTok
session was switched back from Equippd to Paly. TikTok Studio only schedules
10 days ahead, so 3 Jan can't go in before 24 Dec. The TikTok reels use the
carousel's hook as line 1 and its description as line 2. A video's sound is
added in the editor (Sounds → search → + → Save), so the post shows as
"Original sound - Paly" with the song mixed in. Winter-break TikToks swap
`#finalsweek` for `#springsemester`:
`#studytok #collegelife #examprep #springsemester #fyp`.

If a tag's suggestion list never appears, Enter inserts a newline and the
tag stays plain text. Backspace one letter and retype it to refetch the
list. Don't use the "History" chips under the caption: they insert the tag
without TikTok's hashtag ID.

TikTok titles (the hook) and descriptions for H–M:

| Set | Title | Description, before the tags |
| --- | ----- | ---------------------------- |
| H | the practice that felt worse scored 3x higher a week later | same problems, shuffled instead of sorted. it's called Paly, free on the App Store |
| I | you remember what you make, not what you read | answer first, then check. it's called Paly, free on the App Store |
| J | exam in 5 weeks? review about once a week | the spacing, worked out for you. it's called Paly, free on the App Store |
| K | it doesn't take 21 days to build a habit | in the study it took a median of 66. it's called Paly, free on the App Store |
| L | there's a reason you want to start over on january 1 | and a reason it wears off by week 3. it's called Paly, free on the App Store |
| M | 5 things to do in week 1 so you're not cramming in week 7 | one afternoon, each backed by a study. it's called Paly, free on the App Store |

On 14 Dec the two single-image TikToks that repeated the day before's hook
(`vertical-no-deadline` on 16 Dec, `vertical-47-slides` on 20 Dec) were
deleted and replaced with explainers. Later the same day all ten TikToks
were re-uploaded with 4:5 slides and clickable hashtags, and the earlier
versions (9:16, plain-text tags) deleted.

Captions come from the bank above. Instagram and Facebook run the same post
the same day, with the same caption. TikTok posts carry `#fyp #studytok
#collegelife #studytips #examprep` (`#fyp` on every one, plus one topical
tag such as `#finalsweek` or `#flashcards` where it fits) and a plain
"it's called Paly, free on the App Store"; the hook goes in the title
field, which is what shows on the FYP card. Instagram and Facebook posts
end "free on iPhone, link in bio" plus `#studytips #studygram #collegelife
#examprep`. The Facebook copies of 14–19 Dec first went out with only the
caption's first line; they were edited on 14 Dec to match Instagram.

**Hashtags must be real tags.** In TikTok Studio a typed `#tag` saves as
plain text even though the editor looks the same. Type `#tag`, wait about
3 s for the suggestion list, press Enter. That stores a tag with TikTok's
id; check by reading the Draft.js editor state from the React fiber, not
by looking. The web uploader returns no suggestion for `fyp`, so on 14 Dec
an XHR hook on `/api/upload/challenge/sug/` put `{cha_name:'fyp',
cid:'229207'}` at the top of the list (re-install it on every load of the
upload page). In Business Suite, typing a tag opens a suggestion list too;
click blank space to close it rather than pressing Enter, which picks the
first suggestion.

**Sounds.** Every TikTok has one. The first 15–20 Dec uploads went out
silent, and TikTok refuses edits to scheduled posts ("Scheduled posts cannot
be edited"), so each was re-uploaded with a sound and the silent original
deleted (restorable for 30 days under Activity center → Recently deleted).
Pick the sound at upload; it can't be added later.

**Reels.** Screen-recorded reels A–D and explainer reels H–M are in
`marketing/reels/` (how they were made, captions and hooks in its README).
A–D ran 15–18 Dec; H–L are in the winter-break table above. On 15 Dec
the browser's TikTok and Business Suite sessions had been switched to another business's accounts; one reel was
scheduled there by mistake and deleted within minutes. **Before scheduling
anything, check the account:** TikTok Studio's Posts list should show the
Paly carousels; Business Suite's top bar should read Paly, not art4tomorrow.

**Unused on TikTok:** the three `vertical-*` files, by design (9:16).

**Uploading.** Convert the PNGs to JPEG first
(`ffmpeg -i in.png -q:v 2 out.jpg`). Eight explainer PNGs come to ~15 MB
and the browser upload tool caps a call at 10 MB; as JPEGs they're ~2 MB.

---

## What can and can't be scheduled from a desktop browser

Worked out the hard way on 14 Dec 2026.

| Surface | Upload | Schedule | Horizon |
| ------- | ------ | -------- | ------- |
| TikTok Studio → **Photos** tab | yes | yes | 10 days |
| Facebook Page composer | yes | yes | ~29 days |
| Meta Business Suite | yes | yes — Instagram, Facebook, or both | not measured |
| Instagram web | yes | **no** | — |

**TikTok Studio**
- The **Photos** tab sits next to Videos and takes carousels of up to 35
  images. The Videos tab only accepts video, so it looks like photo posts
  are phone-only. They aren't.
- **Pick the sound before scheduling.** "+ Add sound" sits under
  Description. It has a For You list and a search across the full library
  (the account is personal for exactly this reason). Once a post is
  scheduled it can't be edited.
- Scheduling needs a one-time consent the first time. The time picker
  works in 24-hour time.
- Hashtags: pick each one from the suggestion list (see "Hashtags must be
  real tags" above). A scheduled post can't be edited, so a wrong tag
  means delete and re-upload.

**Meta Business Suite**
- Use this for Instagram. Business Suite composer → Post to → untick the
  Facebook Page for an Instagram-only post. If you leave both ticked, the
  Page gets a second copy of whatever is already queued there.
- "Add photo/video" makes a detached `<input type=file>` and calls
  `.click()` on it without adding it to the page. That's why a DOM probe
  finds no input. Patching `HTMLInputElement.prototype.click` to append the
  input to `document.body` first turns it into an ordinary file input that
  can be filled.
- The date box takes typed `mm/dd/yyyy`. The time box is segmented: type
  hour, Right, minutes, Right, `P`.
- After you press Schedule, it offers a paid boost. Choose **Maybe later**.
- The first carousel spun on "Scheduling your post" for minutes but had
  already saved. Check the Planner before you retry.

**Facebook Page composer**
- A scheduled post never reaches Instagram. The "Share to Instagram"
  toggle greys to Off as soon as a schedule is set. Use Business Suite.

**Instagram web**
- There is no scheduler. Advanced settings holds two options and the only
  final button is Share. Schedule through Business Suite instead.
