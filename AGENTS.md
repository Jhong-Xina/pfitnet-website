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
  theme + localisation and `assets/js/main.js` for interactions). No package
  manager or framework; the only build step is the stdlib-Python generator
  `tools/build_projects.py` that rebuilds the Projects gallery markup from
  `assets/img/projects/` (run automatically by Netlify on deploy).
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
  ≤ 980 px, `clamp(1.45rem, 5vw, 1.9rem)` when stacked. Ten client logos
  (Leighton, Build King, Dragages Hong Kong, Hip Hing, Sun Hung Kai Properties,
  Sunley, CRBC, The Hong Kong Jockey Club, CLP and Kent's Construction &
  Engineering — Paul Y. and New World Construction removed 19 Dec 2026) stay
  in full colour at rest; hovering a logo (fine pointers only) pauses the strip
  and scales it 1.1× over 280 ms. In dark mode there is no paper plate: the
  client logos flip to monochrome white (`grayscale(1) invert(1) brightness(2.4)
  contrast(1.45)`, opacity 0.95 — keeps internal knocks/details legible) and
  are scaled 1.15× directly on the dark page.
  JS clones the `.logo-carousel__set` for a seamless 48 s
  marquee (2 identical sets, `translate3d(-50%, 0, 0)`), pausing only on
  viewport hover (fine pointers) and off-screen (`IntersectionObserver`).
  Without JS or under `prefers-reduced-motion` the clone is not created and the
  logos show as a borderless wrapped static grid — 5×2 on wide desktops, 4 per
  row (last pair centred) at 981–1180 px, 2 columns ≤ 980 px. Do not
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
  always sit immediately after Our Services**. Home rail photo 01
  (`service-metal-scaffolding.jpg`) is a **client-supplied 1800×1350 (4:3)
  replacement** (480w/800w/1200w variants, `.svc-panel--scaffolding` →
  `object-position: 26% 50%`; green-netted scaffold on the CLP Power Shatin
  Centre; previously Pexels 11788353) and panel 02 keeps
  `city-of-dreams-cranes.jpg`. Home photos 03, 04, 05 are Pexels-licensed
  **stock placeholders** (`service-ai-equipment.jpg`,
  `service-consultations.jpg`, `service-custom-works.jpg`, 1800×1200 originals
  + 480w/800w/1200w variants, credits in `docs/CONTENT-INVENTORY.md` §4.1c).
  The Services/About/Projects pages keep the original project photos and
  captions. Swap the placeholders when real service photography arrives.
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
  — tall portrait photographs (photos 3–4 are 1000×1500 stock with
  480w/800w/1000w `srcset` variants, Pexels License; **photos 1–2 are
  client-supplied replacements** — photo 1 `hero-tall-scaffold-1.jpg` is
  736×1309 with 480w/736w variants and `object-position: 46% 50%`; photo 2
  `hero-tall-scaffold-2.jpg` is 864×1152 with 480w/800w/864w variants and
  `object-position: 58% 50%` — credits and source URLs in
  `docs/CONTENT-INVENTORY.md` §4.1b). The hero contains **nothing else**
  except the wall and the H1 (no CTA, lede, proof line, partner marks, meta,
  image caption or scroll cue). Layout: `.hero__wall` and `.hero__h1` are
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
  found 1.06 too much. **Home hero load-in (hero section only, CSS-only):**
  `index.html` carries `class="hero-intro"` on `<html>` and a decorative
  `<div class="hero__intro" aria-hidden="true">` inside `.hero` (not a site
  loader, never over the header or on other pages). The lockup is an inline SVG
  built from the self-hosted Archivo variable font by
  `tools/build_hero_wordmark.py` (fontTools instancer at `wght=800, wdth=122`
  + SVGPathPen; 22 glyph paths between the `HERO-WORDMARK:START/END` markers
  in `index.html` — rerun the script after text/type changes, then
  `tools/inline_css.py` if CSS changed). **PROFICIENCY** sits on top and
  **(HK) LIMITED** below, shifted so `(` starts under the `n` of PROFICIENCY:
  **only the final "ncy" horizontally overlaps "(HK)"**, and `LIMITED` extends
  past the top line. `P`, `(HK)` and `L` are orange `--accent` glyphs
  (`.hero__intro-glyph--hi`); the rest are light grey
  (`--hero-intro-muted: #b1b6bd`; dark `#858d97`), Archivo 800 / 122%; the SVG
  is `min(82.2vw, 78rem)` wide (viewBox `1415.76 212.29`, matching the old
  83.5 px type at 1440 and 22.6 px at 390; stroke 1.7 px, 1.15 px ≤ 600 px).
  `ROW_GAP_EXTRA = 8.0` in the generator adds 8 viewBox units of air between
  the rows (ink gap between top line and `(HK)` ≈ 14.2 units → 11.9 px at
  1440, 3.2 px at 390) so the two rows sit slightly further apart while the
  `ncy`/`(HK)` horizontal alignment is unchanged.
  **Animation:** glyph drawing, ink fill and the slide-ins use
  `--ease-in-out: cubic-bezier(0.65, 0, 0.35, 1)` (slow in, fast middle, slow
  out); the pull-back uses `--ease-in: cubic-bezier(0.55, 0, 0.9, 0.55)` —
  slow start then **accelerating exit, no slow-out** (client direction).
  Each glyph traces its outline with `heroGlyphDraw` (330 ms,
  `pathLength="1"`, `stroke-dashoffset: 1 → 0`, staggered
  `--hero-glyph-step: 50ms` in reading order, top line then bottom) while
  `heroGlyphInk` (300 ms, beginning 225 ms after that glyph starts) fills it
  from `var(--paper)` to its grey/orange and retires the stroke; the last
  glyph is fully inked by ~1.6 s. After a short hold, `heroIntroPullback`
  starts at `--hero-pull-start: 1730ms` for `--hero-pull-dur: 540ms` (faster
  than the old recede) on the `perspective: 900px` parent: opacity 1→0, blur
  0→2 px, `translate3d(0, -6px, -600px) rotateX(13deg) rotateY(-7deg)
  scale(0.98)`, `visibility: hidden`. With the accelerating curve the lockup
  is still ~83% opaque at the pull-back midpoint and whips out in the last
  ~30% (opacity ~47% at 2170 ms, gone at 2270 ms). At
  `--hero-slide-start: 1810ms` (80 ms after the pull-back starts, so the
  halves visibly enter while it is still mostly present) the left material
  (photos 1–2 + "Metal Scaffolding") and right material (photos 3–4 + "Tower
  Crane Dealer") slide in from `∓50vw` over `--hero-slide-dur: 900ms` with
  `backwards` fill only, so base transforms return when settled and the photo
  hover pop is untouched. Reduced motion hides `.hero__intro` and leaves the
  hero static/immediate; because it is CSS-only it also works with JS
  disabled. Keep the effect inside the hero — do not reintroduce a full-screen
  loader, the old stamp/carve/filter or a header/other-page intro. Do not bring
  back boxed cards, numbered kickers, arrow chips, bullet dashes, glow
  ellipses or a looping scroll button (AI template tells the client rejected).
  **Hero photo dossier (`#hero-detail`):** clicking any of the four photo
  links (`data-hero-project="0…3"`; `href` kept as the no-JS fallback to
  `services.html#scaffolding` / `#cranes`) is intercepted by `main.js` and
  opens a **full-screen frosted sheet** (`position: fixed; inset: 0;
  z-index: 200`, above header 120 / mobile nav 110; DOM lives inside
  `.hero`, fixed escapes its `overflow: hidden`) instead of navigating. It
  covers the viewport edge-to-edge with no card frame, radius or gutters:
  `.hero__detail-inner` centres at `max-width: 1680px` inside
  `padding: clamp(20px, 3.2vw, 56px)`, `overflow: hidden`; `body.no-scroll`
  locks the page while open, so the sheet carries its own always-visible top
  bar. Glass: `rgba(248,247,244,.74)` light / `rgba(12,14,17,.76)` dark,
  `backdrop-filter: blur(32px) saturate(1.35)`, opaque fallback without
  support. Opening seeds the clicked photo's rect into `--hd-clip-*` via
  `heroClipFrom` (computed against `document.documentElement.clientWidth` /
  `window.innerHeight`, clamped to the viewport) **while the sheet is still
  `hidden`**, then unhides, flushes `getComputedStyle(...).clipPath` and adds
  `.is-open` so `clip-path: inset(...)` → `inset(0)` animates over 560 ms
  `--ease-out` (seeding after unhide makes the base 300 ms rule swallow the
  reveal); content fades in from +150 ms (280 ms) with a 10 px rise from
  +120 ms. After the clip transition it gets `.is-settled` (`clip-path: none`)
  so Safari blurs the unclipped sheet. Closing removes `.is-settled` /
  `.is-open`, re-seeds `--hd-clip-*` from the source photo, shrinks back over
  300 ms and sets `hidden` 320 ms later; reduced motion disables clip/motion
  and shows/hides instantly.
  Top bar: `01 / 04` + category left; right = a **high-visibility orange
  Close button** (`.hero__detail-close`: `--accent-btn` fill, dark
  `--on-accent` text, visible translated label "Close" + X icon, 42 px tall,
  subtle orange shadow). The 01–04 project slider rail was removed by client
  request (do not reintroduce it). Bottom: orange service CTA
  (`services.html#…`) + Next project. Layout: 0.78fr photo / 1.22fr content
  desktop (content column scrolls if tall); ≤ 900 px stacks a banner crop
  above a scrollable grid; ≤ 720 px hides category/rule; ≤ 600 px tightens
  close; ≤ 340 px hides the status count so Close sits alone at the right;
  ≤ 820 px-tall desktop compacts spacing. Content/Next re-render from
  `HERO_PROJECTS` in `main.js` (`name`, `cat`, `alt`, `caption`, `summary`,
  `time`, `client`, `service`, `location`, `sector`, three `details`, `link`,
  `cta`, `pos`; empty `time`/`client` values hide their fact rows) with a
  320 ms ±32 px directional WAAPI slide; the photo shows the cached
  hero responsive file then upgrades to the full original only once opened
  (never preloaded while closed — pass `upgradeImage` to
  `renderHeroProject`). Focus moves to the dialog, Tab is trapped,
  Escape/Close restores focus to the clicked photo; open labels re-render on
  `PFI18N.onChange`. Both `zh-HK` and `zh-CN` carry every static/dynamic
  string including "Close". Profile 01 is the real **MTR 1635 NOL Ancillary
  Works** job for **China Road and Bridge Corporation** — metal scaffolding
  (provision of metal scaffolding, erection and dismantling labour, and
  Certificate Form 5 inspections; location Northern Link, Hong Kong; sector
  rail infrastructure) — captioned "Project profile" and showing the Client
  row instead of a duration. Profiles 02–04 remain **representative
  illustrative copy with placeholder programme durations** ("Representative
  project profile") pending client confirmation — edit `HERO_PROJECTS` and
  both dictionaries together.
  On the home page the order is Hero → Clients carousel ("Trusted
  by Hong Kong's construction leaders") → Our Services (`#services-title`)
  → Featured Projects → Other project references (`#record-title`, the project
  reference list) → Our Partners → CTA; Why Proficiency is removed.
  Our Services is the second `.section` content section, directly after the
  hero + clients carousel, and Featured Projects always follows it directly,
  with Other project references directly beneath Featured Projects.
- Design taste (Emil Kowalski — `emil-design-eng` + `choreograph`, installed at
  `~/.config/opencode/skills/`, source `github.com/emilkowalski/skills`, MIT):
  one entrance per container (the home hero's own staged load-in — SVG glyph
  stroke drawing, eased 3D pull-back, then overlapping paired left/right
  slide-in; other containers one reveal; never per-child stagger); UI
  interactions
  stay crisp (≤ 300 ms; press feedback `:active { transform: scale(0.97) }`
  on `.btn`; `.hero__shot:active` 0.995); motion that moves (the photo hover
  pop, 450 ms) is gated behind `@media (hover: hover) and (pointer: fine)`;
  no infinite decorative loops (the explicitly requested, pausable client logo
  carousel is the one exception); never animate from `scale(0)`; specify exact
  transition properties (no `transition: all`). Start new components from
  these rules before inventing a card or badge.
- Layout rule: no block should leave an obviously empty right side — three-item
  grids span three columns (`.process-grid--3`), and text inside agency rows,
  leader rows, FAQ answers and the About team note fills its column (no `ch`
  max-widths there).
- Agencies: Proficiency represents **SCAFOM-RUX** and **Wolffkran** only.
  Kroll Cranes is no longer an agent — do not add Kroll agency claims or its
  logo (historical project captions for the City of Dreams are the only
  remaining mentions). On home and About the partner roster is `.agency-list`
  with two `.agency-row` rows — role tag + logo on the left, name + discipline,
  one-sentence scope and link on the right (the whole row is clickable, no
  numbers/cards; stacks ≤ 720 px). Wolffkran comes first as the primary
  partner, and the home section is titled "Our Partners".
- Palette: brighter orange theme — `--accent #ff7e29`, `--accent-soft #ff9a55`,
  `--accent-ink #c8470a`, `--accent-btn #ff8a3d` with dark `--on-accent`
  text on primary buttons (never white text on bright orange).
- Home Featured Projects (`.projects-feature` / `.proj--left` /
  `.proj--right`): **keep the two alternating orange pop-out boxes** (Kai Tak
  Sports Park photo left/text right; City of Dreams text left/photo right) —
  the client explicitly rejected replacing them with side-by-side cards. Each
  `.proj__box` keeps its 6px radius with **no box-shadow** (client request) and
  no `::before` slab, and on desktop (≥ 981 px) the left box still bleeds flush to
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
  About, Services (dropdown), Partnership, Projects, Contact, a **light/dark toggle**
  (`[data-theme-toggle]`) and a **language switcher** (`[data-lang-switch]`:
  English · 繁體中文 · 简体中文) — the old "Request a quote" header CTA was
  replaced by these controls; scroll down 30 px tucks it up slowly (0.8 s,
  `.is-away`), scroll up 30 px or near the top brings it back; mobile (≤ 980 px)
  shows brand + hamburger menu with Services sub-links and `[data-theme-toggle]`
  / `[data-lang-option]` controls in `.mobile-controls`. Duplicated in every
  HTML file; keep desktop nav, mobile nav and `aria-current="page"` in sync.
- **Fixed navbar offset (mandatory reminder):** the navbar is `position:
  fixed` and occupies `var(--header-h)` (76 px desktop, 66 px ≤ 980 px) plus
  its 1 px bottom hairline. Page content is offset by `body { padding-top:
  var(--header-h) }`, but **every fixed/absolute overlay, dialog, floating
  sheet, drawer, sub-tab bar or sticky/fixed sub-navigation must normally
  compensate for the navbar space** — use `top: calc(var(--header-h) + 1px +
  <gap>)`, never `top: 0` / `inset: 0`, and keep `z-index` below the header
  (120) and mobile nav (110) so its top bar and controls never clip into or
  slide under the navbar. **Exception — the hero project dossier
  (`#hero-detail`):** the client explicitly asked for this subtab to be
  **full-screen**, so it alone uses `position: fixed; inset: 0; z-index: 200`
  (covering the fixed header, with `body.no-scroll` locked) and carries its
  own prominent orange Close button plus Escape handling; do not shrink it
  back into an inset card. Every other overlay keeps the navbar offset.
  Re-check both desktop and mobile header heights after layout changes.
- Theme & localisation: inline head script sets `html[data-theme]` (stored
  `pf-theme`, defaulting to light) and `html[data-lang]` (stored
  `pf-lang`) before first paint, and paints the root inline
  (`background`/`color-scheme` + `meta[name="theme-color"]`, matching
  `#0e1013` dark / `#ffffff` light) so a saved dark reload never flashes
  white; `html { background: var(--paper) }` backs it up without JS and
  `i18n.js` syncs the inline styles + meta on toggle.
  `assets/js/i18n.js` (loaded before `main.js`)
  holds the zh-HK / zh-CN dictionaries keyed by English source text, walks text
  nodes + `alt`/`aria-label`/`placeholder`/`title`/`data-title`/`data-caption`,
  updates `<title>`/meta description, exposes `window.PFI18N.t()` and
  `.onChange()`. JS-owned dynamic regions use `data-i18n-skip` (lightbox
  count/caption, form status title/text); JS-rewritten control
  labels use `data-i18n-dynamic`. Main pages + shared chrome are fully
  translated; `legal.html` and `terms.html` keep `<main data-i18n-skip>` body
  copy in English and show `[data-lang-note]` when Chinese is active. To add
  copy, add the English string and its zh-HK/zh-CN entries to `i18n.js`.
- Projects gallery (`projects.html`, `.project-gallery` / `.project-group`):
  **photo-only** — no captions, metadata, filters, filtering UI or divider lines.
  Photos live in `assets/img/projects/<project-folder>/` (one folder per
  project; `.jpg/.jpeg/.png/.webp/.gif`, natural filename order, optional
  `title.txt` for the display name, optional `order.txt` for project order).
  Run `python3 tools/build_projects.py` after adding/moving photos or folders
  (Netlify runs it automatically via `netlify.toml` `[build].command`); it
  rewrites only the markup between `<!-- PROJECTS:START -->` /
  `<!-- PROJECTS:END -->` in `projects.html`, the JSON-LD CollectionPage
  ItemList and the `[data-gallery-photo-count]` meta number. Each project is an
  `<article class="project-group" id="<folder>">` (use these anchors for
  deep links): the project name is the only visible text, sitting in the left
  column, with the project's photos flowing in **4 masonry columns** (CSS
  `columns: 4`) to its right. No borders/rules between groups — only vertical
  whitespace. ≤ 1180 px narrows the label column; ≤ 980 px puts the name above
  the photos; ≤ 720 px switches photos to 2 columns. Lightbox is image-only
  (photo, prev/next arrows, count, close; no title/caption text). Keep
  `docs/CONTENT-INVENTORY.md`, `README.md` and `assets/img/projects/README.md`
  in sync if the folder workflow changes.
- Services page tabs: on `services.html` the section tabs
  (Scaffolding … FAQ) are a vertical sticky card sidebar (`.svc-tabs`) beside
  `.svc-content`; Cranes live inside it as sub-tabs under `#cranes`
  (`#crane-services` and `#crane-sale-panel`, hash `#cranes-on-sale`); there is no cranes.html or publications.html page —
  `netlify.toml` redirects the retired URLs to `services.html` anchors.
- CSS workflow: `assets/css/main.css` is inlined into every page's `<head>`
  (`<style data-inline-css="assets/css/main.css">`) to prevent FOUC. After
  editing main.css always run `python3 tools/inline_css.py`. After adding,
  removing or reordering project photos/folders run
  `python3 tools/build_projects.py` first (then `inline_css.py` if CSS also
  changed); run `python3 tools/seo_audit.py` before delivery.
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
