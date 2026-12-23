# Reels — recorded in the Android emulator

Four 28-second screen-recorded reels (A–D), 1080×1920, made 15 Dec 2026. A–D are scheduled for 15–18 Dec
at 12:00 PM ET on TikTok, Instagram (palystudy) and the Facebook Page.

- TikTok uses the silent files here plus a TikTok sound (Study Routine (Lofi),
  LoFi Study, Calm Lofi/Cafe/Study/Vlog, Lofi).
- Instagram/Facebook use `ig-fb/`, the same videos with an original lofi loop mixed in
  (`tools/make_lofi.py`, synthesized, no samples). Business Suite can't schedule an
  Instagram reel once you add its library audio, so the music has to be in the file.

| File | Hook (on screen, first 4 s) | Shows | End card |
| ---- | --------------------------- | ----- | -------- |
| `paly-reel-A.mp4` | watch me turn a 12-slide orgo lecture into a week of studying | upload → "You're all set" → home nugget → 8 nuggets → quiz Q1 | one lecture in. a week of studying out. |
| `paly-reel-B.mp4` | my study app made a 12-question quiz out of my lecture slides | quiz Q1 and Q2, answers and explanations | your lecture, turned into a quiz. automatically. |
| `paly-reel-C.mp4` | setting up the app that texts me my notes | name → colour → classes → hours → add material | set it up once. it sends you the rest. |
| `paly-reel-D.mp4` | my professor's slides, but they send me one idea a day | texts preview → home → a nugget scrolled | one idea a day. no cramming. |

The video tracks are silent. Add a sound on each platform when you upload
(TikTok: **Sounds** in the right-hand panel → search → **+** → **Save**).

Captions:
- TikTok: hook as the first line, then "it's called Paly, free on the App Store",
  then exactly five tags: `#studytok #collegelife #examprep #finalsweek #fyp`.
  TikTok allows at most 5. Pick every tag from the suggestion list.
- Instagram and Facebook: the hook, then "free on iPhone, link in bio
  #studytips #studygram #collegelife #examprep".

## Explainer reels H–M

Six 24–25 s reels made 20 Dec 2026 from the H–M explainer carousels: four
feed slides with a slow push-in, one real app clip cut from the emulator
recordings (with a caption pill), then an end card, joined with short
crossfades. Built by `tools/build_explainer_reel.py <workdir> [H I ...]`;
the cut list for each reel is the `REELS` table at the top of the script.

- `paly-reel-H..M.mp4`: silent audio track, for TikTok (add a sound at upload).
- `ig-fb/paly-reel-H..M.mp4`: the same with the lofi loop, for Instagram and Facebook.

Scheduled on Instagram and Facebook at 5:00 PM ET: H 27 Dec, I 28 Dec, J 29 Dec,
K 31 Dec, L 2 Jan. M is spare there. On TikTok, also at 5:00 PM ET: L 31 Dec
(*Celebration*), K 1 Jan (*Feeling Good*), M 2 Jan (*Eye of the Tiger*), with
the carousel's hook on line 1 and its description on line 2. Instagram and Facebook captions are the hook, then "free on iPhone,
link in bio #studytips #studygram #collegelife #examprep". Over winter break
TikTok swaps `#finalsweek` for `#springsemester`.

## How they were made

1. **Build.** The app is iPhone-only, but a release APK runs fine in the
   `Pixel_10` AVD:
   - `CI=1 npx expo prebuild -p android --no-install` (writes the git-ignored
     `android/`, and rewrites the `android`/`ios` scripts in `package.json`;
     revert that before committing).
   - `cd android && ./gradlew assembleRelease -PreactNativeArchitectures=x86_64`
     with `JAVA_HOME` set to Android Studio's `jbr` (JDK 21; JDK 26 is too new)
     and `ANDROID_HOME` set to the SDK.
   - The local `.env` has only RevenueCat Test Store keys, which RevenueCat
     rejects in a non-debuggable build ("Wrong API Key", then the app closes).
     For recording only, add `debuggable true` to `buildTypes.release` in
     `android/app/build.gradle`, and make `getUseDeveloperSupport()` return
     `false` in `MainApplication.kt`. Never ship that build.
2. **Material.** `tools/lecture.html` → PDF (Edge `--print-to-pdf`), pushed
   to `/sdcard/Download/` and uploaded during onboarding.
3. **Record.** `adb shell screenrecord --bit-rate 16000000 --time-limit 180`,
   driving the app with `adb shell input tap/swipe/text`. Paywall, Pro gates,
   sign-up and anything showing the account email stay out of the cut.
4. **Edit.** `tools/overlay.py` renders the hook pill and end card as
   transparent PNGs through headless Edge. `tools/build_reel.py` cuts, speeds
   up, crops out the Android status and nav bars, centres the phone on a
   blurred copy of itself, lays the hook over the first 4 s and appends the
   end card.
   - screenrecord only writes a frame when the screen changes. Seeking with
     `-ss` into a still stretch lands on the wrong frame and the cut comes
     out far too long. Convert to constant 30 fps first, then `trim`.

Android-only quirk seen while recording: after the keyboard closes on the
sign-up screen, the Create Account button stays half-drawn
(`KeyboardAvoidingView` with `behavior="height"`). It doesn't affect iOS.
