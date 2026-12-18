# Agent instructions — pfitnet-website

## Publishing policy — preview branch only, never `main`

- **User intention (why):** Netlify deploy credits are limited. The user does
  **not** want previews or routine edits published to `main` (the Netlify
  production branch), because every push to `main` consumes a Netlify deploy.
  They want edits published to the existing PR/preview branch so they can
  preview changes without touching production.
- **Default publish target:** `preview/rebuild-v2` (the PR preview branch).
  When website edits are finished and verified, commit them and push to this
  preview branch — this preview-branch publishing is the standing, explicit
  exception to "do not commit or push unless asked". Do not wait for a separate
  request to publish to the preview branch. If the user names another preview
  branch, use that branch.
- **Never publish to `main`:** do not commit or push to `main`, merge the PR,
  run `gh pr merge`, or take any other action that publishes to production
  unless the user explicitly asks for production publication in the current
  conversation. Asking to commit a preview, preview a change, or "publish it"
  means the preview branch, not `main`.
- **Always output a preview link:** every delivery/report must end with a
  clickable preview link for the pushed branch, plus the branch name and short
  commit SHA. The standard no-Netlify preview link is:
  `https://htmlpreview.github.io/?https://github.com/Jhong-Xina/pfitnet-website/blob/preview/rebuild-v2/index.html`
  Verify the link resolves and serves the pushed commit before reporting it
  (replace the branch in the URL if a different preview branch was used).
  The raw GitHub CDN caches branches for up to ~5 minutes, so verify with and
  also include the commit-pinned link
  `https://htmlpreview.github.io/?https://github.com/Jhong-Xina/pfitnet-website/blob/<short-sha>/index.html`
  when the branch cache is still stale. Include any verified hosted Netlify
  preview URL too when available; local fallback:
  `python3 -m http.server 8080` → http://localhost:8080.
- **No-Netlify guardrails:** keep Netlify production branch = `main`, branch
  deploys = None and deploy previews = Off; `netlify.toml` skips docs-only
  commits via `build.ignore`. GitHub Pages only serves `main`, so the raw
  htmlpreview link above is the preview.
- **Git safety:** plain `git`/`gh` only — no `--force`, no `--admin` merges;
  if a push is rejected (protection, non-fast-forward), report the failure
  instead of working around it. Never commit secrets or machine-local files
  (`.env`, seeds, bundles, caches); leave them out and report what was
  excluded. Read-only local git commands (`git status`, `git diff`, `git log`)
  are always fine.

## Project context

- Static site for Proficiency (HK) Limited: hand-written HTML, one CSS file
  (`assets/css/main.css`), two vanilla-JS files (`assets/js/i18n.js` for
  theme + localisation and `assets/js/main.js` for interactions). No build
  step, no package manager, no framework.
- Deploy target: Netlify via `netlify.toml` (publish directory `.`, legacy
  301 redirects, security headers + CSP, asset caching). The contact form uses
  Netlify Forms (`name="quote"`, `data-netlify="true"`) with an automatic
  mailto + WhatsApp fallback when the POST to `/` is not handled.
- Fonts: only **Archivo** (self-hosted variable font) for Latin/numerals;
  Chinese locales fall back to system CJK stacks via `html[data-lang]`. Do not
  reintroduce Instrument Serif or any other display serif.
- Backgrounds: every page and every section is paper (`--paper` white in light
  mode; `html[data-theme="dark"]` overrides the token block to near-black paper
  with off-white ink and `--accent-ink #ffa15f`); separate sections with spacing
  and 1px hairlines, not tinted/grey bands. Only the footer is charcoal. Do not
  add borders/gridlines around the client logo carousel. Keep the generous
  section rhythm (`--section-top` 60–108 px, `--section-bottom` 76–132 px) so
  each section reads as its own block, and put
  no `position: sticky` on content sections (the Services tab sidebar `.svc-tabs`
  is the only sticky element).
- Motion: `main.js` adds a 1.2 s scroll-triggered load-in (no delay, no
  stagger) to every `<section>` in `<main>` (except `.hero`) via `[data-anim]`
  / `.is-inview`. The trigger line is **3/4 of the way down the viewport**
  (`rootMargin: "0px 0px -25% 0px"`, threshold 0; the scroll fallback checks
  `r.top < innerHeight * 0.75`). Blocks taller than two viewports get
  `data-anim="fade"` (opacity only, no rise) so
  in-page anchors inside them (e.g. Terms TOC) land accurately. Keep it
  progressive: visible without JS, disabled under `prefers-reduced-motion`, and
  covered by a debounced scroll fallback (no global timer, so every section
  still animates whenever it is reached).
- Intro loader & carved stamp (first page view per tab/session only): every
  page has an inline head script (before the inlined style) that checks
  `sessionStorage["pf-loader-seen"]`, skips under `prefers-reduced-motion`, sets
  `html.is-loading` and arms a 7 s failsafe, plus a `.page-loader` overlay.
  The overlay is a full-screen ink (`--charcoal`, z-index 400) cover: top meta
  ("Hong Kong · Since 2004" / "Scaffolding · Cranes", right half hidden
  ≤ 600 px), the white `.wordmark` **Proficiency / (HK) Ltd.** — a split
  frame-wide lockup ("Proficiency" flush left, "(HK) Ltd." flush right,
  **11cqw**, line-height **0.95** so the "y" descender clears "(HK) Ltd.",
  weight 800 / stretch 122%) — the orange `000%` counter and a 2 px progress
  bar. `main.js` `initPageLoader` shows it for at least **1.8 s** (`MIN_SHOW`)
  while `load` + `document.fonts.ready` settle (4.2 s cap), then lifts the ink
  sheet (660 ms), removes the loader and unlocks scroll; hash deep links are
  re-scrolled after cleanup. **No loader on page changes or reloads** — only
  the first page load per tab; do not clear `pf-loader-seen` on navigation. On
  home the two split lines fly as a per-line FLIP (line 1 anchored left, line
  2 right) inward to the real smaller `.hero__carve` line boxes and swap on
  `Animation.finished` so the swap is position-identical. On landing `land()`
  adds a brief **300 ms hero screen shake** (`.hero` keyframes ±4 px / ±2 px,
  settling back to 0,0 — carve stays fixed relative to the hero); the letters
  themselves have no bounce, scale or nudge, and there is no outer drop shadow.
  `.hero__carve` (`.wordmark`, `width: 84.8cqw` — centred; line 1 "Proficiency"
  flush left and line 2 "(HK) Ltd." flush right so the stamped words **keep
  the loader's left/right split** — type **9.1cqw**, height-clamped between
  the caption rows). The width is set to the second line plus the prefix
  "Proficie" so the horizontal overlap is only the final **"ncy" sitting over
  "(HK)"** (with ")" and "Ltd." just beyond line 1's right edge) — keep that
  split if type/line breaks change. `.hero__carve` is `opacity: 0;
  visibility: hidden` by default and shown only while `html.is-stamped`. Its
  subtle **indent shadow from all edges** is the inline SVG filter
  `#pf-carve-indent` in `index.html` (`filter: url(#pf-carve-indent)` on
  `.hero__carve`): blur SourceAlpha (stdDeviation 1.1), invert it, clip to
  SourceAlpha, tint black at 0.30 opacity and merge over the white glyphs.
  Keep it subtle and narrow — no outer drop shadow or heavy/thick edge
  darkening. It rests for
  **2.0 s** (`CARVE_HOLD`) after the loader clears, fades out over **0.9 s**
  (`CARVE_FADE`), then loses `is-stamped`. Leaving the
  hero also hides the words immediately: a scroll/resize check calls
  `resetCarveHold()` once less than 50% of `.hero` remains in view (cancelling
  hold/fade), and `pagehide` + persisted `pageshow` reset the carved state so
  navigating away / returning via bfcache never shows stale words. So revisits
  / later page changes / reduced motion / no JS show no carved words, and the
  clean four-photo hero returns. Home also has a debug `.intro-replay` button
  ("Replay intro", fixed bottom-left, `data-replay-intro`, translated by i18n)
  that rebuilds the saved loader markup, jumps to the top and replays
  loader → stamp → hold → fade on demand (cancelling any hold/fade in progress;
  kept for debugging — remove the button + handler for production if no longer
  wanted).
- Clients carousel (home, `section.trust` / `.trust__inner` / `.logo-carousel`):
  sits **directly under the hero**, before Our Services, as a **compact
  horizontal band** closed by a full-width 1px `--line` border-bottom (the old
  stats strip below it was deleted — do not reintroduce it):
  `.trust__inner` is a 5fr/9fr grid with `.trust__title`
  (eyebrow "Clients" + "Trusted by Hong Kong's construction leaders") on the
  **left of the carousel** and the logo strip on the right. There is **no
  description/intro copy** and **no Pause/Play button** (explicit client
  request). Keep trust padding tight (`padding-top: clamp(20px, 2.2vw, 32px)`,
  `padding-bottom: clamp(26px, 3vw, 44px)`; ~198 px tall at 1440) and borderless.
  The title stacks above the carousel at ≤ 720 px. H2 size
  `clamp(1.35rem, 2.2vw, 2.05rem)` desktop, `clamp(1.2rem, 2.2vw, 1.65rem)`
  ≤ 980 px, `clamp(1.45rem, 5vw, 1.9rem)` when stacked. Eight client logos are
  greyscale at rest (`filter: grayscale(1); opacity: 0.62`); hovering a logo
  (fine pointers only) pauses the strip, restores full colour and scales it
  1.1× over 280 ms. JS clones the `.logo-carousel__set` for a seamless 44 s
  marquee (2 identical sets, `translate3d(-50%, 0, 0)`), pausing only on
  viewport hover (fine pointers) and off-screen (`IntersectionObserver`).
  Without JS or under `prefers-reduced-motion` the clone is not created and the
  logos show as a borderless static 4×2 grid (2 columns ≤ 980 px). Do not
  reintroduce the old `.logo-wall` / full-colour-by-default grid, the right-hand
  intro paragraph, a pause button, or the title above the carousel on desktop.
- Our Services rail (home, `section.services-board` / `.svc-rail` / `.svc-panel`):
  rebuilt from the ground up as five borderless photo plates in one row — each
  an `<a>` to its service anchor (`services.html#scaffolding`, `#cranes`,
  `#ai-equipment`, `#consultations`, `#custom-works`) with a fixed-height
  cover photo (`clamp(280px, 28vw, 400px)`), orange number, title and a
  collapsed summary + "View service" CTA. Under `html.js` on ≥ 981 px the
  `.is-open` panel grows (`flex-grow: 2.25` vs 1, 420 ms `--ease-out`), its
  photo zooms 1.03 and `.svc-panel__more` opens via `grid-template-rows:
  0fr → 1fr`; the first panel starts open. Hovering with a fine mouse pointer
  (`pointermove`, mouse only) or keyboard `focus` moves `.is-open`. Below
  981 px the rail becomes a hairline-separated vertical list with square
  thumbnails and all summaries visible; without JS or under reduced motion all
  five panels show full copy in equal columns. End with the `.svc-rail__foot`
  link to `services.html`. Do not bring back the old `.svc-index` list + side
  image panel. On the home page **Featured Projects (`.projects-feature`) must
  always sit immediately after Our Services**.
- No sticky positioning anywhere: header, sub-nav, Why-Proficiency image and
  legal sidebar all scroll normally. The home hero
  is exactly the screen below the fixed navbar (`height: calc(100svh -
  var(--header-h))`, overflow hidden) and is a **staggered four-photo wall
  with top-left and bottom-right captions** (client sketch concept, rounds
  15–18): four equal tall portrait photographs inside a **white frame on all
  four sides** (`--hero-pad: clamp(28px, 4vw, 56px)`; `padding: var(--hero-pad)`
  → 56 px top/right/bottom/left at 1440, 28 px on phones) with the **same
  larger gap between every photo** (`--hero-gap: clamp(8px, 1.4vw, 22px)` →
  20 px at 1440). Photos 1–2 `hero-tall-scaffold-1.jpg` +
  `hero-tall-scaffold-2.jpg` → `services.html#scaffolding`; photos 3–4
  `hero-tall-crane-1.jpg` + `hero-tall-crane-2.jpg` → `services.html#cranes`
  — native 2:3 portrait stock photographs (1000×1500 + 480w/800w `srcset`
  variants, Pexels License; credits and source URLs in
  `docs/CONTENT-INVENTORY.md` §4.1b). At rest the hero contains **nothing else**
  except the wall and the H1 (no CTA, lede, proof line, partner marks, meta,
  image caption or scroll cue); the hidden `.hero__carve` overlay exists only
  for the home intro loader stamp described above. Layout: `.hero__wall` and
  `.hero__h1` are
  stacked in the same single `.hero` grid cell (`grid-area: 1 / 1`), each an
  identical 4-column × 3-row grid:
  `grid-template-rows: var(--hero-caption-h) minmax(0, 1fr) var(--hero-caption-h)`,
  `column-gap: var(--hero-gap)`, `row-gap: clamp(14px, 2.2vh, 24px)`, with
  `--hero-caption-size: clamp(2rem, 5vw, 5rem)`,
  `--hero-caption-lh: 0.86`,
  `--hero-caption-h: calc(var(--hero-caption-size) * var(--hero-caption-lh) * 2)`
  (72 px type / 124 px caption row at 1440; 80 px max at 1920 — deliberately
  larger than round 17's 54.7 px but smaller than the 87.8 px first pass).
  Scaffolding photos (`--scaf1`, `--scaf2`) occupy columns 1–2 and span rows
  2–3 (starting **below** the left caption); crane photos (`--crane1`,
  `--crane2`) occupy columns 3–4 and span rows 1–2 (starting at the top of
  the frame, **above** the right caption). All four photos end up the same
  height (inner height − caption row − row gap: ≈ 568 px at 1440×900), with
  the left pair offset down by one caption row + gap. `.hero__h1`
  (`pointer-events: none`, `z-index: 5`) shows only **Metal / Scaffolding**
  above the two left photos (row 1, columns 1–2, `text-align: left`, flush
  left to the frame) and **Tower Crane / Dealer** below the two right photos
  (row 3, columns 3–4, `text-align: right`, flush right to the frame), each
  stacked on **two lines** with `<br>` (`Metal <br>Scaffolding`, `Tower Crane
  <br>Dealer` — keep the space before `<br>` so `textContent` still reads
  "Metal Scaffolding" / "Tower Crane Dealer") — ink `--ink` on white, weight
  800, `font-stretch: 122%`, `letter-spacing: -0.035em`; phones (≤ 600 px)
  override `--hero-caption-size: clamp(1.18rem, 6.2vw, 2rem)`,
  `--hero-caption-lh: 0.9`, `font-stretch: 106%`,
  `letter-spacing: -0.04em` (24.2 px at 390) so "Scaffolding" and "Tower
  Crane" always fit their halves; no text-shadow, panel, glow or gradient.
  Keep the full H1 text: `<span class="sr-only">Professional </span>` and
  `<span class="sr-only"> Sale &amp; Rental and </span>` flank the two
  strongs so `textContent` stays "Professional Metal Scaffolding Sale &
  Rental and Tower Crane Dealer".
  **Hovering a photo pops it up gently** (`.hero__shot:hover`:
  `scale(var(--pop-s))` = **1.03**, `filter: brightness(1.05)`, inset
  highlight + a **much more subtle soft shadow** (`0 12px 28px -8px
  rgba(0, 0, 0, 0.28)`, `0 4px 12px -4px rgba(0, 0, 0, 0.16)`), `z-index: 4`,
  450 ms `--ease-out`, gated
  behind `@media (hover: hover) and (pointer: fine)`; `:active` scale 0.995;
  `:focus-visible` pop + white outline; the reduced-motion block resets
  z-index/transform/filter/shadow). Keep the expansion subtle — the client
  found 1.06 too much. The H1 rises once (`heroRise` 600 ms `--ease-out`). Do
  not bring back boxed cards, numbered kickers, arrow chips, bullet dashes,
  glow ellipses or a looping scroll button (AI template tells the client
  rejected). On the home page the order is Hero → Clients carousel ("Trusted
  by Hong Kong's construction leaders") → Our Services (`#services-title`)
  → Featured Projects → Our Partners → Why Proficiency → Track record → CTA;
  Our Services is the second `.section` content section, directly after the
  hero + clients carousel, and Featured Projects always follows it directly.
- Design taste (Emil Kowalski — `emil-design-eng` + `choreograph`, installed at
  `~/.config/opencode/skills/`, source `github.com/emilkowalski/skills`, MIT):
  one entrance per container (the hero H1 rises once, 600 ms `--ease-out:
  cubic-bezier(0.23, 1, 0.32, 1)` — never per-child stagger); UI interactions
  stay crisp (≤ 300 ms; press feedback `:active { transform: scale(0.97) }`
  on `.btn`; `.hero__shot:active` 0.995); motion that moves (the photo hover
  pop, 450 ms) is gated behind `@media (hover: hover) and (pointer: fine)`;
  no infinite decorative loops (the explicitly requested, pausable client logo
  carousel is the one exception); never animate from `scale(0)`; specify exact
  transition properties (no `transition: all`). Start new components from
  these rules before inventing a card or badge.
- Layout rule: no block should leave an obviously empty right side — three-item
  grids span three columns (`.process-grid--3`), and text inside agency cards,
  leader rows, FAQ answers and the About team note fills its column (no `ch`
  max-widths there).
- Agencies: Proficiency represents **SCAFOM-RUX** and **Wolffkran** only.
  Kroll Cranes is no longer an agent — do not add Kroll agency claims or its
  logo (historical project captions for the City of Dreams are the only
  remaining mentions). On home and About Wolffkran is the primary partner
  (first/left, `.agency-card--primary`), and the home section is titled
  "Our Partners".
- Palette: brighter orange theme — `--accent #ff7e29`, `--accent-soft #ff9a55`,
  `--accent-ink #c8470a`, `--accent-btn #ff8a3d` with dark `--on-accent`
  text on primary buttons (never white text on bright orange).
- Home Featured Projects (`.projects-feature` / `.proj--left` /
  `.proj--right`): **keep the two alternating orange pop-out boxes** (Kai Tak
  Sports Park photo left/text right; City of Dreams text left/photo right) —
  the client explicitly rejected replacing them with side-by-side cards. Each
  `.proj__box` keeps its 6px radius, **single plain `box-shadow`**
  (`0 24px 50px -14px rgba(19, 21, 24, 0.4)` — no `::before` slab or manual
  shadow shape), and on desktop (≥ 981 px) the left box still bleeds flush to
  the left viewport edge with no left frame, the right box mirrors it on the
  right. The boxes **slide in from their own sides** on reveal (`.js
  .proj__box`, `--proj-slide: clamp(80px, 20vw, 300px)`, ± translateX,
  opacity 0 → 1 over 1.2 s `--ease` / 0.8 s opacity, driven by
  `.proj.is-inview`); `.projects-feature { overflow-x: clip }` contains the
  slide/bleed. `.proj + .proj` vertical gap was tightened to
  `clamp(36px, 3.9vw, 56px)` (56 px at 1440, 36 px ≤ 923 px — was up to
  120 px). Inside `.proj__content`, editorial type formatting: `.crane-tag`
  becomes a 12px uppercase tracked `--accent-ink` label led by a 22×1.5 px
  orange line (no square); H3 `clamp(2rem, 3.4vw, 3rem)` / line-height 1 /
  tracking −0.035em; paragraph 17px / 1.65 `--body`; `.proj__label` is an
  11.5px muted uppercase label with a trailing 1px `--line` rule; the
  "What we provided" `.fact-list` uses CSS counters (`01`, `02`…) in 11px
  `--accent-ink` numerals in a 26px column, 12px vertical padding, hairline
  row dividers, no square bullets; gallery `.link-arrow` margin-top 26px. At
  ≤ 980 px both rows stack in one column (`grid-column: 1 / 13; grid-row:
  auto; margin: 0`), boxes stay framed inside the container, and the 36 px
  gap applies.
- Navigation: fixed **top navigation bar** (`header.site-header`) with Home,
  About, Services (dropdown), Projects, Contact, a **light/dark toggle**
  (`[data-theme-toggle]`) and a **language switcher** (`[data-lang-switch]`:
  English · 繁體中文 · 简体中文) — the old "Request a quote" header CTA was
  replaced by these controls; scroll down 30 px tucks it up slowly (0.8 s,
  `.is-away`), scroll up 30 px or near the top brings it back; mobile (≤ 980 px)
  shows brand + hamburger menu with Services sub-links and `[data-theme-toggle]`
  / `[data-lang-option]` controls in `.mobile-controls`. Duplicated in every
  HTML file; keep desktop nav, mobile nav and `aria-current="page"` in sync.
- Theme & localisation: inline head script sets `html[data-theme]` (stored
  `pf-theme`, else `prefers-color-scheme`) and `html[data-lang]` (stored
  `pf-lang`) before first paint; `assets/js/i18n.js` (loaded before `main.js`)
  holds the zh-HK / zh-CN dictionaries keyed by English source text, walks text
  nodes + `alt`/`aria-label`/`placeholder`/`title`/`data-title`/`data-caption`,
  updates `<title>`/meta description, exposes `window.PFI18N.t()` and
  `.onChange()`. JS-owned dynamic regions use `data-i18n-skip` (gallery status,
  lightbox title/caption/count, form status title/text); JS-rewritten control
  labels use `data-i18n-dynamic`. Main pages + shared chrome are fully
  translated; `legal.html` and `terms.html` keep `<main data-i18n-skip>` body
  copy in English and show `[data-lang-note]` when Chinese is active. To add
  copy, add the English string and its zh-HK/zh-CN entries to `i18n.js`.
- Services page tabs: on `services.html` the section tabs
  (Scaffolding … FAQ) are a vertical sticky card sidebar (`.svc-tabs`) beside
  `.svc-content`; Cranes live inside it as sub-tabs under `#cranes`
  (`#crane-services` and `#crane-sale-panel`, hash `#cranes-on-sale`); there is no cranes.html or publications.html page —
  `netlify.toml` redirects the retired URLs to `services.html` anchors.
- CSS workflow: `assets/css/main.css` is inlined into every page's `<head>`
  (`<style data-inline-css="assets/css/main.css">`) to prevent FOUC. After
  editing main.css always run `python3 tools/inline_css.py`.
- Terms (`terms.html`) is rendered as full HTML (preamble + 26 sections) with
  the PDF as a download/open link — never embed the PDF in an iframe.
- Research and content decisions: `docs/RESEARCH.md`,
  `docs/CONTENT-INVENTORY.md`. Open content questions for the client are in
  `docs/CONTENT-INVENTORY.md` §5.

## Local preview and testing

```bash
python3 -m http.server 8080          # plain static preview
```

Test harnesses (Playwright + Python header/forms simulator) live outside the
repo in `../pfitnet-research/` — see `netlify_sim.py`, `qa_site.js`,
`test_interactions.js`, `test_netlify.js`.
