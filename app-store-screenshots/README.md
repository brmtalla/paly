# Paly App Store Screenshots

Upload the set in `v2/` to App Store Connect.

- **Size:** 1290 x 2796 px portrait — "iPhone with Dynamic Island (large
  display)". That is the highest required iPhone resolution, and App Store
  Connect scales it down for every smaller device size, so this is the only
  set you need to upload.
- **Format:** PNG, 8-bit RGB, no alpha channel (Apple rejects transparency).

## Rebuilding

```
powershell -ExecutionPolicy Bypass -File app-store-screenshots/v2-source/export.ps1
```

Headless Edge renders `v2-source/index.html` once per shot (`?shot=1..6`) and
asserts the output dimensions. Copy, ordering and screen content all live in
`v2-source/index.html` (`SHOTS`) and `v2-source/screens.js` (`SCREENS`).

## How `v2/` is built

The phone screens are rebuilt in HTML at iPhone point scale rather than
captured from a device. That was a deliberate swap from the earlier set:

- The real captures carried a screen-recording dot in the status bar, a
  stitching seam where two scroll positions were joined, and blur smudges
  from anonymising course data.
- They were shot in **dark** mode, where `colors.card` is
  `rgba(255,255,255,0.12)` — translucent cards on the deep accent page, which
  collapse into mush at App Store thumbnail size.

`v2/` renders **light** mode instead, where `colors.card` is `#FFFFFF`: solid
white cards on the deep accent, legible when the store shrinks a screenshot to
a couple of hundred pixels wide. Every colour comes from `src/theme/colors.ts`
with the Indigo accent, which is the closest theme colour to the royal blue in
`assets/icon.png`. The backdrop gradient is built from colours sampled out of
the icon itself, so the listing and the icon read as one brand.

Sample data (classes, instructor, uploads) is fictional. No student's course,
name or phone number appears on the listing.

Shot 2 is the Messages thread. Paly delivers through SendBlue
(`supabase/functions/_shared/sms.ts`), which sends iMessage with an SMS
fallback, so Paly's messages are *received* bubbles — grey, left-aligned —
and only the student's own replies are blue. Bubble colours match
`landing/src/components/PhoneMockup.tsx`. The message text uses the real
templates in `supabase/functions/_shared/promptMessage.ts` and
`deliver-prompts`; the two-way Q&A is the shipped inbound feature in
`sendblue-inbound` (`handleQuestion`), which is Pro-gated.

One review note: App Review guideline 2.3.3 asks that screenshots show the
app in use. Shot 2 shows Messages rather than Paly's own interface. It sits
at position 2 of 7, behind a real app screen, so a reviewer sees plenty of
Paly UI first. If it ever draws a 2.3.3 rejection, screenshots can be swapped
in App Store Connect without a new build.

`v2-source/index.html` can also float a received-message bubble over the
phone on shot 1 (`overlay: true`). It is off by default: as a grey bubble it
sat on the white cards with too little separation, and shot 2 tells the same
story better.

Inter is vendored in `v2-source/fonts/` (SIL Open Font License) so the export
does not depend on the network or on whatever UI font the machine happens to
have.

## Product page header

`header/product-page-header.png` is the creative asset for the new product
page header placement, built by `header-source/` with the same pipeline and
the same brand tokens as the screenshots.

    powershell -ExecutionPolicy Bypass -File app-store-screenshots/header-source/export.ps1

3840 x 1646 (21:9), PNG, no alpha — the spec is at
developer.apple.com/help/app-store-connect/reference/app-information/creative-assets-specifications/
The export script asserts the dimensions and reads the PNG IHDR colour type,
so a file that would fail Apple's validator fails the build instead.

The layout is driven by Apple's two zones. The **art safe area** is only
1646 x 661, centred at (1097, 493) — 43% of the width — and is the sole
region guaranteed visible across devices and orientations, so the icon,
wordmark and single line of copy sit there and nothing else does. The
**auxiliary area** is the rest: gradient wash and drifting message bubbles,
blurred and knocked back to 26-40% so they stay atmosphere rather than
compete with the lockup. All of it is expendable, because narrow devices
crop it away.

Run the script with `-Guides` to also write `product-page-header-GUIDES.png`,
which outlines the safe area. That copy is for checking composition and is
not an upload.

Two further placements use the same creative-asset system and are not built
yet: **search results** (3:2, 1920 x 1280 up to 3840 x 2560) and the
**universal asset** (16:9, 5244 x 2950, PNG only) which can serve both
placements from one file.

## Earlier sets

`final-framed/` is the previous set at 1284 x 2778 (the older 6.5" slot),
built from real device captures in `actual-edited/`. Kept for comparison.
Original captures, editing crops and contact sheets stay local and are ignored
by Git.
