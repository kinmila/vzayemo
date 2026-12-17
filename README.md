# Vzayemo first preview

Private local draft built 2026-11-29 from KinMila’s supplied brief. Branch preview/first-version. Node build.mjs produces one bilingual index.html. No external dependencies for build. System Georgia serif, ivory/olive/bronze editorial design. No participant photos or future placeholder sections.

Both daily 09:00/22:00 Kyiv meetings currently use the same password-free URL at user request. Removing pwd from link does not disable Zoom meeting passcode. Applications are mailto only, manually administered; no backend or Zoom integration. Individual card recipients are expressly separate from fund legal details. No fund IBAN/use of funds invented.

Local tests: node check.cjs (existing local Playwright dependency, system Chromium); 320/390/768/1440, both languages with and without JS, actual language clicks, disclosures, no overflow/pageerrors; inspected desktop/mobile screenshots. Time module checked winter/summer and both DST transition days. Mailbox and Zoom admission not live verified. Copy button delivery not yet independently verified.

Not published. DNS unchanged. Before public launch confirm cardholder consent, final wording and independent review. Preview screenshot is a design draft, not proof of public availability. Source/build retained locally.

Revision 15:03: user requested only discussed wording. Removed promotional hero, slogans, seal, numbered labels and navigation; single readable column, brand and language switch only. Both locales rebuilt and browser-tested.

15:10: supplied Zoom photo included in both locales in LOCAL draft at user request. No external publication; public participant consent remains to confirm. Responsive/image-load checks pass.

15:24 mobile-first correction: centered brand, short existing description, supplied photo (future video slot), schedule, remaining content. No new copy. Both languages and four widths pass browser checks.

15:27 dark background matching supplied Zoom image. Replaced paraphrased intro with literal excerpt from user invitation; participation and practice instructions restored to supplied wording with minimal sentence-start capitalization; EN translated correspondingly.

15:35 authoritative source is user resend. Short description and full practice description preserved verbatim in Ukrainian; supplied UA and EN Principle paragraphs preserved exactly (no extra translated sentence). English practice copy translated. source-copy.json and DOM equality assertions protect these texts. Layout unchanged.

15:41 English is now sole rendered source version. Centered logo > English definition (geographic etymology omitted) > supplied photo > 2-column schedule. Visitor local time is primary, UTC secondary; original Europe/Kyiv recurrence retained internally so sessions are not silently moved. No-JS UTC fallback is date-stamped at build time. Source Ukrainian retained only privately in repository/history, not rendered. Four widths and JS/noJS gates pass, mobile screenshot inspected. Not published; DNS unchanged.

15:52 working delivery: node build.mjs && node package.mjs creates delivery/Vzayemo.html, a self-contained offline page with inline image/style/script. Tested actual file:// loading from Chromium snap permitted folder, three visitor timezones, photo, native disclosures, clipboard handler using mocked browser clipboard, exact Zoom/mailto destinations and zero network requests/errors. External Zoom admission and email delivery are not verified. Public hosting remains deferred; no DNS changes. File can be shared directly with owner, not a screenshot.

Internal deployment 15:58: container vzayemo-internal-static, caddy:2.11.7-alpine, read-only dist/config mounts, restart unless-stopped. Port 4394 bound only 100.90.56.118 (Tailscale) and 192.168.1.215 (LAN). No public tunnel, DNS or domain changes. Verified HTTP 200/noindex header and served source SHA256 equality. Owner browser reachability remains to confirm. Stop with docker stop vzayemo-internal-static.

## Current state — 2026-11-29 16:05 CET
Latest user request supersedes English-only revision: EN index.html and UK uk.html with native language links (work without JS). Supplied invitation and practice description now open each page; full original Principle text restored in both languages, including Ukrainian first paragraph and English etymology. Existing photo, Zoom URL, membership, about and gifting unchanged. Browser-local times primary; explicit 09:00 / 22:00 Kyiv recurrence plus UTC secondary; without JS Kyiv times visible. No location tracking.
Verified served private site: 16 combinations (two languages × four widths × JS/noJS), exact source-copy equality, real language clicks, loaded photo, disclosures, no overflow or page errors. Three visitor timezones and summer/winter/DST recurrence checks pass. EN desktop and UK mobile screenshots inspected. Portable EN delivery regression checks pass; both language files regenerated. No public exposure, DNS or service changes. Zoom admission not independently verified.
Possible courses and TikTok/YouTube broadcasts remain future ideas; no invented links, enrollment or streaming integrations. Backup before edits: backups/before-bilingual-20261129.tar.gz.

## Video + principle-first — 2026-11-29 16:10 CET
Latest request: full Principle is now first after header in each corresponding locale, no duplicate lower section. Supplied original 26.717s 590×1280 MP4 replaces photo; native controls, playsinline, preload metadata, no autoplay. Original bytes retained (SHA256 e20295c88b9d6f87145db41d7254d1b93be32aaf7f78b1a52ec6568abc6286c5). Photo retained as historical asset, not rendered. Portable deliveries regenerated with inline MP4.
Verification: node check.cjs PASS16 combinations, exact copy/order, metadata/controls, language switch, responsive/noJS, three zones and DST; node check-delivery.cjs PASS; node check-video.cjs PASS actual playback advanced beyond0.5s without media errors. Live Range request206 video/mp4. UK mobile fullpage and actual video frame screenshots inspected. No public/DNS/service changes.

## Presence simplification — 2026-11-29 16:17 CET
User correction: body font16px (was18), h2 22px / h3 19px, principle section title removed in both locales (paragraphs unchanged), one opposite-language link only: EN shows Укр, UK shows En. Intro invitation and practice-description paragraphs no longer rendered in either locale; replaced with Взаємо-присутність / Vzayemo-presence heading above video. Video now native autoplay muted loop playsinline, controls retained for pause/manual fallback. MP4 retained rather than heavy GIF. Browser autoplay can still be restricted by visitor device/browser settings. Zoom recurrence and remaining sections unchanged.
Verification PASS:16 viewport/language/JS combinations including16px/body, one opposite-language link, removed intro/title and localized presence heading, unchanged exact principle copy, no overflow/page errors. Automatic muted loop playback advanced beyond0.5s without click/play() injection. Offline delivery regression PASS. ENmobile and UKdesktop screenshots inspected.

## Pronunciation + compact header — 2026-11-29 16:22 CET
Body15px, header top padding28px (previously56px desktop/54px mobile), language link top8px. Speaker icon next to logo in both languages plays stored Ukrainian Взаємо MP3 only on user click; accessible localized label/title and status, repeatable playback, native audio-file link fallback without JS. No browser-voice dependency or audio autoplay. Synthetic male voice generated by OpenAI gpt-4o-mini-tts/onyx, explicit Ukrainian pronunciation and second-syllable stress instructions; not a recording of a human Ukrainian announcer. Only word and pronunciation directions sent for synthesis. Portable files inline MP3 as well as MP4.
Verification PASS: real audio-icon click/replay across EN/UK390/1440, correct15px font and28px top padding, MP3 decoded without error; ASR uk transcription exactly Взаємо. Full16-combination site and offline regression PASS, inline audio present both portable files; ENmobile screenshot inspected. This verifies word recognition and playback, not an independent human phonetic review.

## Browser locale + burger — 2026-11-29 16:32 CET
Early inline script (src/locale.js) on entry root/index.html routes to uk.html if any navigator.languages entry is uk/uk-*. User choice stored as vzayemo-language in localStorage takes priority. Explicit ?lang=en/uk in menu links records manual choice; direct uk.html stays Ukrainian. Root redirect preserves query and maps section hash #en-* to #uk-*. Blocked localStorage is caught; no IP lookup, geolocation, third-party request or backend change. Without JS the explicit static language pages and native menu work; no automatic detection. file:// skips auto-routing; portable link filenames rewritten.
Burger is a native details/summary disclosure (keyboard/noJS), five section anchors (Principle, Presence, Schedule, About, Gifting), plus sole opposite-language link inside. JS closes on section/language selection, Escape(return focus) and outside click. Existing audio/video/time features retained.
Verification: check-menu-locale.cjs PASS uk-UA redirect, uk as secondary browser language, persisted manual English, direct Ukrainian URL, denied storage;320/390/1440 menu, five anchors, language location, Escape/outside close. check.cjs16combinations PASS, check-audio.cjs real playback/replay PASS, offline check-delivery.cjs PASS.320mobile/1440desktop menu screenshots inspected. Public exposure/DNS/service unchanged.

## Shared-silence copy — 2026-11-29 16:47 CET
Renamed displayed practice heading and burger item to ВзаємоМовчання / Vzayemo-silence (existing -silence anchors unchanged). Immediately below video and above schedule: exact supplied Ukrainian gathering sentence and participation instruction, plus corresponding English translation. Moved first instruction out of disclosure to avoid duplication; other instructions and original Principle paragraphs unchanged.24px gap after video. Both portable files regenerated.
Verification PASS:16browser combinations, exact post-video Ukrainian/English paragraphs and placement assertions, original Principle equality, locale switch/noJS/media/time regressions; UKmobile screenshot inspected.

## Invitation placement — 2026-11-29 16:52 CET
Moved gathering sentence above video (below practice heading), participation instruction stays below video. Session labels now Ранкова / Вечірня and Morning / Evening, still09:00/22:00Kyiv recurrence. English translated invitation moved correspondingly; no other copy/media/navigation changes. Both portable files regenerated.
Verification PASS16 browser combinations including exact invitation before video, participation after video and Morning/Evening labels in both languages; UKmobile screenshot inspected.

## Temporary public preview — 2026-11-29 16:55 CET
User requested public sharing. Dedicated Quick Tunnel now exposes existing static origin, no DNS/production edits. URL/deploy/rollback and verification: PUBLIC-PREVIEW.md. Noindex retained(not access control); address temporary.

## Paragraph swap + countdown — 2026-11-29 17:04 CET
Swapped participation and not-prayer paragraphs in both locales: not-prayer now after video; participation in How to take part, after nonmember instruction. All supplied paragraph text preserved. Added countdown before schedule, exact UK label Наступне взаємовчання за: / EN Next shared silence in:, HH:MM:SS, recomputed from actual Date each second and on tab visibility. Uses existing Kyiv09/22 recurrence/DST conversion. During15minute session displays Взаємовчання триває / Shared silence is happening now, then switches to next start. Hidden without JavaScript, schedule fallback remains. No ticking screenreader announcements(role timer/aria-live off). Same public tunnel/address.
Verification PASS16site language/viewport/JS combos with swapped paragraph assertions;12countdown boundary cases locally and on public HTTPS(Kyiv winter/summer, before/start/end15min, midnight/nextday, real ticking/zero crossing, other visitor timezone), public mobile/desktop menu/video/audio/email regressionPASS; UKmobile screenshot inspected.

## Passcode note — 2026-11-29 17:14 CET
Moved existing Zoom-passcode/admin email note into How to take part / Як долучитися disclosure in both locales; text/link unchanged, standalone note removed. Both portable files rebuilt.
Public browserPASS both locales: note inside disclosure only, initially hidden, summary click reveals, email decodes to exact mailto.

2026-11-29 17:19: club membership heading, description and mail link moved inside participation disclosure in both locales, after passcode note; text/link unchanged. Portable files rebuilt.

2026-11-29 17:28 spacing correction: blank gap after participation disclosure was accumulated details bottom margin + practice section bottom padding/border + About top padding, not leftover club content. Removed bottom practice padding/border and last details bottom margin, About top padding24px, only at this boundary in both locales. Baseline measured summary-to-About-heading gap98px mobile/114px desktop.

2026-11-29 17:31 footer: compact13px menu duplicates five burger section links in the same order, localized EN/UK. Contact address block retains existing vzayemo@gmail.com only, localized label, no invented contact channels. Wraps on narrow screens; single language switch remains inside burger. Portable files regenerated.

2026-11-29 17:39: schedule hash target moved from two-session grid to countdown itself, both locales; burger/footer links unchanged and now land on timer. Countdown label+digits pure white(#fff), scroll-margin24px. Portable files regenerated.

## Cloudflare Workers static assets

Use Node.js 22.19 or newer and npm. The vanilla build uses only Node.js.
Wrangler is pinned to 4.173.0 in the npm lockfile.

```sh
npm ci
npm run deploy:dry-run
```

The dry run rebuilds `dist/`, runs the static checks, and invokes Wrangler
without uploading. Run `npm run check:static` for the dependency-free build and
test gate. The historical Playwright checks depend on their original browser
setup and preview endpoints.

The asset allowlist limits uploads to the two locale pages, their scripts,
stylesheet and media, and `robots.txt`. The offline HTML under `delivery/`,
the historical `dist/meeting.jpg`, and any stale files under `dist/` are
excluded. The root serves `index.html` through an internal rewrite so the
browser keeps its URL, query, and hash. Both `/index.html` and `/uk.html`
remain available directly, and missing paths return 404. Workers applies the
same response headers as the Caddy preview. Noindex is a crawler directive
and provides no access control.

`npm run deploy` is the publishing command for a future authorized release.
Confirm the target account, existing Worker identity (`vzayemo` is unverified),
and public exposure before using it.

## Orbital background

The opening background uses `src/earth-orbit.webp`, a photorealistic Earth
illustration generated with OpenAI image generation. The build serves it locally
and the offline HTML packager embeds it. Regenerate both formats with
`npm run build && node package.mjs`.

## Localized social cards
Committed 1200×630 PNG covers: src/social-uk.png and src/social-en.png.
Regenerate optionally with Python/Pillow: python3 scripts/social-covers.py.
No image-generation API, runtime font request, or build dependency is needed.

The user confirmed https://vzayemo.kinmila.workers.dev on 2026-12-17.
Both /index.html and /uk.html returned HTTP 200 with the expected locale in
a live check. This is the durable default for ordinary builds; SITE_ORIGIN
can override it with another HTTPS origin. Static HTML contains absolute,
locale-specific Open Graph/Twitter image and page URLs without JavaScript.
Offline packaging preserves these public metadata URLs while rewriting local
navigation. Both covers are copied and allowlisted. No crawler/indexing
directives have changed. New social metadata is not verified as published.

Future domain migration (only after that domain is ready): run
`SITE_ORIGIN=https://vzayemo.org npm run build && node package.mjs`.
The single origin setting in src/social.mjs drives canonical links, og:url,
og:image and twitter:image for both languages. This does not provision a
domain or change deployment configuration; the current default stays on
workers.dev until the migration is authorized.
