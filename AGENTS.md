# Agent instructions — pfitnet-website

## Do not commit or push to GitHub unless explicitly told

- **Never** run `git commit`, `git push`, `gh pr create`, `gh pr merge`, or any
  other action that publishes to a remote, unless the user explicitly asks for
  it in the current conversation. Leave finished work as uncommitted local
  changes and report what changed.
- **Why:** GitHub pushes trigger automatic deploys (Netlify builds) and the
  user wants to conserve limited Netlify deploy credits.
- **Credit-saving guardrails:** `main` is the Netlify production branch — do
  not push to it for previews. Put work on a `preview/*` branch (GitHub Pages
  only serves `main`, and Netlify branch deploys / deploy previews should stay
  disabled). `netlify.toml` skips builds for docs-only commits via
  `build.ignore`.
- Asking to commit is not permission to push, and vice versa. When in doubt,
  ask first.
- When permission is given: plain `git`/`gh` only, no `--force`, no `--admin`
  merges, and never commit secrets or machine-local files.

## Project context

- Static site for Proficiency (HK) Limited: hand-written HTML, one CSS file
  (`assets/css/main.css`), one vanilla-JS file (`assets/js/main.js`). No build
  step, no package manager, no framework.
- Deploy target: Netlify via `netlify.toml` (publish directory `.`, legacy
  301 redirects, security headers + CSP, asset caching). The contact form uses
  Netlify Forms (`name="quote"`, `data-netlify="true"`) with an automatic
  mailto + WhatsApp fallback when the POST to `/` is not handled.
- Fonts: only **Archivo** (self-hosted variable font). Do not reintroduce
  Instrument Serif or any other display serif.
- Backgrounds: every page and every section is white (`--paper`); separate
  sections with spacing and 1px hairlines, not tinted/grey bands. Only the
  footer is charcoal. Do not add borders/gridlines around the client logo wall.
  Keep the generous section rhythm (`--section-top` 60–108 px, `--section-bottom`
  76–132 px) so each section reads as its own block, and put no `position: sticky`
  on content sections (the Services tab sidebar `.svc-tabs` is the only sticky element).
- Motion: `main.js` adds a 1.2 s scroll-triggered load-in (no delay, no
  stagger) to every `<section>` in `<main>` (except `.hero`) via `[data-anim]`
  / `.is-inview`. The trigger line is **3/4 of the way down the viewport**
  (`rootMargin: "0px 0px -25% 0px"`, threshold 0; the scroll fallback checks
  `r.top < innerHeight * 0.75`) — the stat counters use the same line. Blocks
  taller than two viewports get `data-anim="fade"` (opacity only, no rise) so
  in-page anchors inside them (e.g. Terms TOC) land accurately. Keep it
  progressive: visible without JS, disabled under `prefers-reduced-motion`, and
  covered by a debounced scroll fallback (no global timer, so every section
  still animates whenever it is reached).
- No sticky positioning anywhere: header, sub-nav, services photo panel,
  Why-Proficiency image and legal sidebar all scroll normally. The home hero
  is exactly the screen below the fixed navbar (`height: calc(100svh -
  var(--header-h))`, overflow hidden) and is a **four-photo vertical wall**
  (client sketch concept, rounds 15–16; tested by `test_round12.js`): four
  equal tall portrait photographs in one 4-column grid inside a **white
  frame** on the left, right and bottom (`--hero-pad: clamp(28px, 4vw, 56px)`;
  `padding: 0 var(--hero-pad) var(--hero-pad)` → 56 px sides/bottom at 1440,
  28 px on phones; wall height = hero height − bottom band, width = viewport −
  2 × side band) with the **same larger gap between every photo**
  (`--hero-gap: clamp(8px, 1.4vw, 22px)` → 20 px at 1440). Photos 1–2
  `hero-tall-scaffold-1.jpg` +
  `hero-tall-scaffold-2.jpg` → `services.html#scaffolding`; photos 3–4
  `hero-tall-crane-1.jpg` + `hero-tall-crane-2.jpg` → `services.html#cranes`
  — native 2:3 portrait stock photographs (1000×1500 + 480w/800w `srcset`
  variants, Pexels License; credits and source URLs in
  `docs/CONTENT-INVENTORY.md` §4.1b). The hero contains **nothing else**
  except the H1 overlay (no CTA, lede, proof line, partner marks, meta,
  caption or scroll cue). The overlay (`.hero__h1`, `position: absolute;
  inset: 0 var(--hero-pad) var(--hero-pad) var(--hero-pad); pointer-events:
  none`, same 4-column grid + gap) shows only **Metal / Scaffolding** (left
  half, grid columns 1–3) and **Crane / Dealer** (right half, 3–5), each
  stacked on **two lines** with `<br>` (`Metal <br>Scaffolding`, `Crane
  <br>Dealer` — keep the space before `<br>` so `textContent` still reads
  "Metal Scaffolding" / "Crane Dealer") — white, weight 800,
  `clamp(2.4rem, 6.6vw, 7rem)` desktop/tablet (95 px at 1440),
  `clamp(1.35rem, 7vw, 2.1rem)` phones, heavy multi-layer dark drop shadows,
  no glow/gradient; each word is centred on its half of the wall. Keep the
  full client-specified H1 text: `<span
  class="sr-only">Professional </span>` and `<span class="sr-only"> Sale &amp;
  Rental and </span>` flank the two strongs so `textContent` stays
  "Professional Metal Scaffolding Sale & Rental and Crane Dealer".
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
  rejected). On the home page, Our Services (`#services-title`, "Our
  Services") is the second content section, right after the hero + stats
  strip.
- Design taste (Emil Kowalski — `emil-design-eng` + `choreograph`, installed at
  `~/.config/opencode/skills/`, source `github.com/emilkowalski/skills`, MIT):
  one entrance per container (the hero H1 rises once, 600 ms `--ease-out:
  cubic-bezier(0.23, 1, 0.32, 1)` — never per-child stagger); UI interactions
  stay crisp (≤ 300 ms; press feedback `:active { transform: scale(0.97) }`
  on `.btn`; `.hero__shot:active` 0.995); motion that moves (the photo hover
  pop, 450 ms) is gated behind `@media (hover: hover) and (pointer: fine)`;
  no infinite decorative loops; never animate from `scale(0)`; specify exact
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
- Home Featured Projects (`.proj--left` / `.proj--right`): two orange photo
  boxes (Kai Tak Sports Park, City of Dreams) with a **single plain
  `box-shadow`** — no `::before` slab or manual shadow shape. On desktop
  (≥ 981 px) the left box has no frame on its left side and bleeds flush to the
  left viewport edge (photo edge-to-edge); the bottom box mirrors it on the
  right (caption right-aligned). Mobile/tablet keeps the framed card inside
  the container. Each box slides in from its own side on reveal (`.js
  .proj__box`, `--proj-slide`) driven by `.proj.is-inview`; `.projects-feature`
  and `body` use `overflow-x: clip` so the slide and bleed never cause
  horizontal scrolling.
- Navigation: fixed **top navigation bar** (`header.site-header`) with Home,
  About, Services (dropdown), Projects, Contact + "Request a quote"; scroll down
  30 px tucks it up slowly (0.8 s, `.is-away`), scroll up 30 px or near the top
  brings it back; mobile shows brand + hamburger menu with Services sub-links.
  Duplicated in every HTML file; keep desktop nav, mobile nav and
  `aria-current="page"` in sync. On `services.html` the section tabs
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
