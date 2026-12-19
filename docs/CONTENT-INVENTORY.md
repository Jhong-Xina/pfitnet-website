# Content Inventory & Migration Map

**Source crawled:** `https://www.pfitnet.com` (Google Sites), 17 December 2026 — Home, About Us, Our Services, Cranes-On-Sale, Past Projects, Publications, Contact Us, Legal Declaration, Terms & Conditions.
**Method:** raw HTML of every page + headless-browser render (text, DOM order, live layout and screenshots) + original images and embedded Google Drive PDFs downloaded through the browser session.
**Result:** every piece of usable copy, all 24 photographs used, the client logo set (now 10 logos, refreshed 19 Dec 2026) + 2 manufacturer logos, both PDFs, and the office/warehouse map coordinates were carried into the new static site. Typos and broken phrasing were copy-edited; facts were preserved. Anything that needs the client's confirmation is listed in §5.

---

## 0. Revision log (17 December 2026, client review — not yet pushed)

| Change | Detail |
|---|---|
| **Client logo set refreshed (19 December 2026)** | Home clients carousel now carries **10 logos**: **New World Construction** and **Paul Y. Engineering** removed; **China Road & Bridge Corporation (CRBC)**, **The Hong Kong Jockey Club**, **CLP Group** and **Kent's Construction & Engineering** added (sources in §4.2; all transparent PNGs, trimmed to alpha bounds). Logo files for the two removed clients were deleted from both `tools/logo-sources/` and `assets/img/logos/`. The marquee is now 48 s over the 10-logo set; the static no-JS / reduced-motion fallback is a borderless wrapped grid — 5×2 on wide desktops, 4 per row with the last pair centred at 981–1180 px, 2 columns ≤ 980 px. |
| **Hero photo dossier (19 December 2026)** | Clicking any home hero photo no longer navigates immediately: `main.js` intercepts normal clicks (`data-hero-project="0…3"`) and opens a fixed frosted dossier card (`#hero-detail`) instead — inset below the fixed navbar (`--hd-gap-x`, `--hd-gap-top`, `--hd-gap-bottom`), centred at max-width 1440 px, 8 px radius, 1 px hairline + soft shadow, `z-index: 100` below the header/mobile nav, so the hero stays visible around it. The card expands out of the clicked photo's rectangle via 560 ms `clip-path: inset(... round 8px)` → `inset(0 0 0 0 round 8px)` (`--ease-out`, edges clamped to the card box), then fades/rises its photo + project brief in (content 280 ms from +150 ms, 10 px rise from +120 ms); the settled panel drops the clip (`.is-settled`) so `backdrop-filter: blur(30px) saturate(1.35)` blurs the hero behind the light/dark glass tint (`rgba(248,247,244,.70)` / `rgba(12,14,17,.72)`, opaque fallback without backdrop-filter). Closing contracts back toward the source photo over 300 ms and hides 320 ms later; reduced motion is instant. Four **representative** profiles live in `HERO_PROJECTS` in `main.js` and both Chinese dictionaries in `i18n.js`: **01 Concrete Frame Access Scaffold** (metal scaffolding, Kowloon, 8–10 weeks) · **02 Tower Façade Maintenance Scaffold** (metal scaffolding, Hong Kong Island, 12–14 weeks) · **03 Twin Tower Crane Package** (tower cranes, Kowloon, 18 months) · **04 Luffing-Jib Crane for Tight Sites** (tower cranes, Hong Kong, 12–14 months). Each panel shows full photo, project name, project time, service type, location, sector, three numbered details, service CTA and Next project; top bar has `01 / 04` + category, numbered tabs (01–04) and close. Desktop is a 0.78/1.22 photo–content split (content scrolls if tall); ≤ 900 px stacks a banner crop over a scrollable brief; ≤ 600 px tightens controls; short desktop viewports (≤ 820 px tall) compact spacing. Focus is trapped in the dialog, Escape/close returns focus to the photo, body scroll locks while open; images show the cached responsive hero file then swap to the full original on open (no page-load preload of the full files); without JS the photo links still go to `services.html#scaffolding` / `#cranes`. **The four profile names, durations and scope bullets are illustrative placeholders — confirm or replace (see §5 item 15).** |
| **Hero load-in (19 December 2026)** | Home **hero only**, CSS-only (`<html class="hero-intro">` on `index.html`; no site loader, header/other pages untouched). `tools/build_hero_wordmark.py` (fontTools instancer at `wght=800, wdth=122` + `SVGPathPen`) converts **PROFICIENCY** / **(HK) LIMITED** from `archivo-normal.woff2` into 22 inline SVG glyph paths between `HERO-WORDMARK:START/END` markers in `index.html`; `P`, `(HK)`, `L` are orange `--accent` glyphs, the rest light grey (`--hero-intro-muted: #b1b6bd`, dark `#858d97`). Bottom line is shifted so `(` starts under the `n` of PROFICIENCY — only `ncy` horizontally overlaps `(HK)`, `LIMITED` extends past the top line. `ROW_GAP_EXTRA = 8.0` adds 8 viewBox units of air between the two rows (viewBox `1415.76 212.29`; ink gap ≈ 14.2 units → 11.9 px at 1440, 3.2 px at 390) without changing the horizontal overlap. Glyph drawing, ink fill and slide-ins use `--ease-in-out: cubic-bezier(0.65, 0, 0.35, 1)` (slow in, fast middle, slow out); the pull-back uses `--ease-in: cubic-bezier(0.55, 0, 0.9, 0.55)` (slow start, then accelerating exit — no slow-out). `heroGlyphDraw` traces each outline (`pathLength="1"` + `stroke-dashoffset: 1 → 0`, 330 ms, 50 ms reading-order stagger, round caps, 1.7 px non-scaling stroke / 1.15 px ≤ 600 px) while `heroGlyphInk` (300 ms from +225 ms) fills from `var(--paper)` into grey/orange and retires the stroke; last glyph done ~1.6 s. After a short hold, `heroIntroPullback` runs at 1730 ms for 540 ms on a `perspective: 900px` parent (`translate3d(0, -6px, -600px) rotateX(13deg) rotateY(-7deg) scale(0.98)`, blur/opacity 0, visibility hidden) with that accelerating ease (still ~83% opaque at the midpoint, ~47% at 2170 ms, gone at 2270 ms). `heroInLeft` (photos 1–2 + "Metal Scaffolding") and `heroInRight` (photos 3–4 + "Tower Crane Dealer") start at 1810 ms (80 ms into the pull-back), slide from `∓50vw` over 900 ms with `backwards` fill and visibly enter while the lockup is still large/receding; base transforms return for hover. Reduced motion hides the intro/keeps the hero static; without JS the CSS effect still runs. Old `heroRise` / drawn paper-word / colour-only intro removed. |
| **Display serif removed** | Instrument Serif deleted from the CSS, HTML and `assets/fonts/`. Every heading, quote, stat and numeral is now **Archivo only**. The charter pull-quote in the CTA band is restyled as an Archivo statement. |
| **Single white background** | All grey section bands (`.section--surface`), the form panel, pull-note and legal sidebar are now white; panels use 1px hairlines. Only the charcoal footer remains dark. |
| **Section load-ins** | Every `<section>` in `<main>` (except the hero, which keeps its own entrance) now staggers its content blocks in on scroll via `[data-anim]` / `.is-inview`. Without JS, under `prefers-reduced-motion`, or after a 4 s failsafe, everything is visible. |
| **Navbar rebuilt** | Added a **Home** link to desktop and mobile nav; **Services** is now an interactive dropdown (hover, click, Enter/Space, Arrow keys, Escape, outside click, focus return) linking the five services + Cranes on sale; the mobile menu lists Services sub-links. Nav numbering became 01 Home … 07 Contact. |
| **"Trusted by Hong Kong's construction leaders" rebuilt** | Old uneven `.logo-grid` replaced by `.logo-wall`: a uniform 4×2 hairline matrix (2×4 on tablet/mobile) with full-colour, optically balanced logos — no greyscale filter, no empty holes. Heading now uses the standard editorial section layout. |
| **Agencies rebuilt** | Separate "Our agencies" section (home) and "Our agencies" block (About) as two editorial columns (`.agency-card`): number, role tag, large logo, name + discipline, description, link. |
| **Kroll Cranes removed as an agency** | Agency claims removed from home stats (3 → 2), "Why Proficiency", services index, services page, FAQ, cranes page, footers, meta descriptions and logos (`kroll.png` deleted). Historical project captions for the City of Dreams still name Kroll cranes as the cranes supplied at the time — see §5 item 12. |
| **Logos upgraded** | Official website logos sourced for Leighton, Build King, Dragages, Hip Hing, SCAFOM-RUX (recoloured navy for white backgrounds) and Wolffkran; Wikipedia SVG for Sun Hung Kai Properties; legacy captured logos retained for New World Construction, Paul Y. Engineering and Sunley. See §4.2. |
| **Netlify readiness** | Added `netlify.toml` (publish `.`, 301 redirects from the old Google Sites URLs, security headers + CSP, asset caching); contact form now posts to **Netlify Forms** (form `quote`) with automatic mailto + WhatsApp fallback. See README. |
| **Repo policy** | `AGENTS.md` (project) and the global OpenCode `AGENTS.md` now forbid committing or pushing unless explicitly instructed, to avoid burning Netlify deploy credits. |
| **Preview round 2 tweaks** | Wider gap between adjacent hero buttons/links (`.btn-row` 28–34 px); hero photo frame changed to landscape 4:3 (matches the 2000×1500 source) in a 6/6 hero split, and the Why-Proficiency frame to 3:2 (matches its 955×628 photo) so landscape photos are no longer cropped into portrait frames; logo wall cell borders removed (borderless 4×2 grid); scroll load-in slowed to 1.2 s with a 160 ms base delay + 110 ms stagger; the global reveal timer was replaced by a debounced scroll fallback so every section still animates whenever it is reached. Services section left unchanged. |
| **Preview branch** | All of the above lives on branch `preview/rebuild-v2` (PR #1) with `main` untouched; preview via GitHub raw (htmlpreview) or locally — no Netlify deploy consumed. |
| **Preview round 4 tweaks** | (Navigation sidebar superseded by round 4b.) **Cranes moved out of the navbar** into the Services › Cranes block as sub-tabs (`Crane sales & rental` | `Cranes on sale`, the latter holding the two Liebherr listings, catalogue downloads and comparison table); `cranes.html` deleted and 301-redirected. **Publications page removed** (`publications.html` deleted, all links removed, `/publications` 301 → `services.html#ai-equipment`). Section top padding reduced (`--section-top` 34–60 px, tighter section-head, page-head, trust, CTA, service rows). |
| **Stats strip deleted + Featured Projects tightened/restyled** | Removed the home **stats section** (`20+ yrs · 24h · 2 · 200t`) entirely: markup, `.stats`/`.stat*` CSS, responsive rules and the `[data-count]` count-up JS. The clients band is now followed directly by Our Services and closes with a full-width `1px --line` border-bottom. **Featured Projects** keeps its alternating orange pop-out boxes, outer edge bleeds, single plain shadow and slide-in from each side (the side-by-side flat-card experiment was reverted at client request). The vertical gap between the two projects is tightened from `clamp(64px, 8vw, 120px)` (115 px at 1440) to `clamp(36px, 3.9vw, 56px)` (56 px at 1440, 36 px on phones/tablets). Project copy is restyled: orange line + tracked uppercase location tag, larger 48 px H3, 17 px paragraph, trailing-rule "What we provided" label, and numbered `01…` hairline rows replacing the orange square bullets. |
| **Our Services rebuilt + Featured Projects moved under it** | Home order becomes **Hero → Clients carousel → Stats → Our Services → Featured Projects → Our Partners → Why Proficiency → Track record → CTA**. The old left list + right photo panel (`.svc-index` / `.svc-item`) is replaced by `.svc-rail`: five borderless photo plates (`.svc-panel`) linking to `services.html#scaffolding`, `#cranes`, `#ai-equipment`, `#consultations`, `#custom-works`. On desktop the open panel grows to 2.25× (`flex-grow` 420 ms), its photo zooms 1.03 and its summary + "View service" CTA open; hover via fine mouse pointer (`pointermove`) or keyboard focus moves the open state, first panel starts open. ≤ 980 px becomes a hairline-separated vertical list with square thumbnails and all summaries visible; without JS / reduced motion all five panels show full copy in equal columns. Foot link → `services.html`. |
| **Hero round 18 — white space above, staggered captions, Tower Crane Dealer** | `.hero` has white space on all four sides (`padding: var(--hero-pad)` → 56 px at 1440, 28 px phones). **Metal / Scaffolding** (ink type `clamp(2rem, 5vw, 5rem)` → 72 px at 1440, 80 px max; smaller than the 87.8 px first pass but larger than round 17's 54.7 px) sits above the two left scaffolding photos; the two right crane photos begin under the top whitespace and **Tower Crane / Dealer** remains below them (full H1: "Professional Metal Scaffolding Sale & Rental and Tower Crane Dealer"). Captions are flush left/right to the frame, equal row heights, and photo pairs keep equal heights (≈ 568 px at 1440×900; `--scaf1/2` span rows 2–3; `--crane1/2` span rows 1–2). Phones use `clamp(1.18rem, 6.2vw, 2rem)` (24.2 px at 390) so "Scaffolding" and "Tower Crane" fit their halves. |
| **Clients logo carousel (18 December 2026)** | Home order becomes **Hero → Clients carousel → Stats → Our Services → Our Partners → Why Proficiency → Featured Projects → Track record → CTA**: the "Trusted by Hong Kong's construction leaders" section sits directly below the hero as a compact horizontal band (`.trust__inner`, 5fr/9fr): eyebrow + heading on the **left of the carousel**, description/intro removed, **no pause button**, tight padding (top 20–32 px, bottom 26–44 px; ~198 px tall at 1440); title stacks above the carousel ≤ 720 px. The 4×2 `.logo-wall` is replaced by `.logo-carousel`: eight client logos are greyscale at rest (`filter: grayscale(1); opacity: 0.62`) and expand 1.1× into full colour on hover (fine pointers only, paused strip). JS duplicates the logo set for a seamless 44 s marquee that pauses on viewport hover and off-screen; without JS or under `prefers-reduced-motion` it stays a borderless static 4×2 grid (2 columns ≤ 980 px) with no duplicate set. |
| **Why Proficiency rebuilt (18 December 2026)** | Home "Why Proficiency" rebuilt from the ground up as an editorial spread (`.why__head` / `.why__grid` / `.why__list` / `.why__media`): the section title keeps the **standard h2 scale** (same font size as every other section heading, one line) at left with the old aside ("Experience, efficiency and excellence — in practice.") bottom-aligned at right (follow-up: an initial poster-scale two-line title was resized to match the section headings above). Below, a 6/6 split: left ledger of the three principles — hairline rows, oversized orange numerals `01–03`, larger headings, body copy and proof-stat figures (`2004`, `24 hr` / `1 day`, `SCAFOM-RUX` / `Wolffkran` with notes) — and right the tall Wolffkran/Parisian Macao photo whose frame stretches to the ledger height with its orange-rule caption. ≤980 px stacks: aside above title, photo becomes a full-width 16:10 film crop (`object-position: 50% 15%`), then the full-width ledger; ≤600 px returns to the 4:5 portrait plate. `.why__grid` enters 110 ms after the masthead in the standard section load-in; without JS/reduced motion everything is static and visible. New proof-label strings added to both zh-HK and zh-CN dictionaries; the old `.principles*` styles and fact-line markup are removed. |
| **Preview rounds 12–16 tweaks** | **Hero rebuilt around the client's sketch concept and stripped to its essentials** (research + Emil Kowalski taste pass in `docs/HERO-RESEARCH.md`). The hero is the screen below the fixed navbar (`height: calc(100svh − var(--header-h))`) holding **only four tall portrait stock photographs** (Pexels License, 1000×1500 with 480w/800w `srcset` variants) in one 4-column grid with **white space on the left, right and below** (`padding: 0 var(--hero-pad) var(--hero-pad)`, `--hero-pad: clamp(28px, 4vw, 56px)` → 56 px sides and bottom at 1440, 28 px on phones) and **one larger, identical gap between every photo** (`clamp(8px, 1.4vw, 22px)` → 20 px at 1440; no pairs): `hero-tall-scaffold-1.jpg` + `hero-tall-scaffold-2.jpg` → `services.html#scaffolding`; `hero-tall-crane-1.jpg` + `hero-tall-crane-2.jpg` → `services.html#cranes` (each photo a link; ≈ 317×768 at 1440, ≈ 78×750 at 390). The **only** overlay is the H1: `<span class="sr-only">Professional </span><strong class="xbold hero__word hero__word--left">Metal <br>Scaffolding</strong><span class="sr-only"> Sale &amp; Rental and </span><strong class="xbold hero__word hero__word--right">Crane <br>Dealer</strong>` — visible words are just **Metal / Scaffolding** (left half) and **Crane / Dealer** (right half), each stacked on **two lines** with `<br>`, white, weight 800, `clamp(2.4rem, 6.6vw, 7rem)` desktop/tablet (95 px at 1440) and `clamp(1.35rem, 7vw, 2.1rem)` phones, heavy five-layer dark drop shadow (up to 90 px blur), no glow; centred on the wall (overlay inset matches the frame); `pointer-events: none` lets hover through. **Hover pop (gentle since round 16):** `.hero__shot:hover` scales **1.03**, brightness 1.05, inset white highlight + deep two-layer shadow, `z-index: 4`, 450 ms `--ease-out`, gated behind `@media (hover: hover) and (pointer: fine)`; `:active` 0.995; `:focus-visible` pop + white outline; reduced motion resets it. Meta, lede, CTAs, proof line, partner marks, captions and the "Scroll" cue were removed from the hero in round 15. H1 overlay enters once (`heroRise` 600 ms strong ease-out). |\n| **Preview round 10 tweaks** | **Featured Projects boxes**: the manual lighter-orange slab (`::before`) is gone — each orange box now carries one plain `box-shadow` (`0 24px 50px -14px rgba(19,21,24,.4)`). On desktop the **left box has no frame on its left side and bleeds flush to the left viewport edge** (photo edge-to-edge, square outer corners, caption inset on the frame side); the bottom box **mirrors** it on the right (photo edge-to-edge on the right, caption right-aligned), with horizontal overflow clipped by `.projects-feature` and `body`. Mobile/tablet keeps the framed card inside the container. Each box **slides in from its own side** (`--proj-slide`, left from negative X, right from positive X) when `.proj` receives `.is-inview`. **Scroll-reveal trigger line moved to 3/4 from the top of the screen** (`rootMargin: 0 0 -25%`, threshold 0; fallback `0.75 × innerHeight`) for all section load-ins, the project boxes and the stat counters, so animations play while visible; blocks taller than two viewports (legal document, services layout) fade without the 34 px rise so anchor jumps (e.g. Terms TOC) land accurately. |\n| **Preview round 9 tweaks** | **Stats strip**: every stat centred horizontally (equal padding, dividers between columns) with justified captions (`text-align: justify; text-align-last: center`). **Our Services lede** smaller (15.5 px) and lighter (muted grey) via `.lede--subtle`. **Agencies section retitled "Our Partners"**; **Wolffkran moved to the left and made primary** (`agency-card--primary`: wider column, 2px orange top rule, larger logo 76 px and heading; SCAFOM-RUX second) on home and About. **Why Proficiency**: "Why Proficiency" is now the big H2 and "Experience, efficiency and excellence — in practice." became the small grey left margin note; the photo is now vertical — `parisian-macau-wolffkran.jpg` (Wolffkran crane at The Parisian Macao) in a 4:5 portrait frame. **Featured Projects** (retitled from "Featured project", aside "Selected work") now shows **two** projects: Kai Tak Sports Park (orange photo box popping out from the left with layered slab + shadows; description + "What we provided" on the right) and City of Dreams, Macau below with the photo box popping out on the right and description on the left. **Brighter, lighter orange theme** across the site: `--accent #ff7e29`, `--accent-soft #ff9a55`, `--accent-ink #c8470a`, primary buttons `#ff8a3d` with dark `#1a1208` text (7.9:1), footer accent `#ff9a5c`. |
| **Preview round 8 tweaks** | Home hero H1 becomes **"Professional Metal Scaffolding Sale & Rental and Crane Dealer"** with **"Metal Scaffolding"** and **"Crane Dealer"** wrapped in `<strong class="xbold">` (Archivo weight 800 vs 600, kept on one line each on ≥ 520 px; "Dealership" → "Dealer"). **Our Services** is now the second home section (immediately after the hero + stats strip, before Clients): home order is Hero → Stats → Our Services → Clients → Agencies → Why Proficiency → Featured project → Track record → CTA; its heading is retitled from "Five services, one point of contact." to **"Our Services"**. Section spacing made generously airy: `--section-top` 60–108 px, `--section-bottom` 76–132 px, section-head margin up to 60 px, plus larger trust / CTA / page-head / service-row / stats / team-block spacing (≥ 150 px whitespace measured between consecutive home sections at 1440 px). |
| **Preview round 7 tweak** | Active Services sidebar tab now enlarges its label and number (scale 1.3× with a 0.32 s ease transition; 1.12× on the mobile horizontal row so neighbours never collide) — the enlargement moves with the scroll-spy highlight. |
| **Preview round 6 fix** | Services tab sidebar highlight now follows the section currently under the reading line (~35% down the viewport) on every scroll — it no longer stays on the tab last clicked: the scroll-spy was rewritten from a narrow IntersectionObserver band to a deterministic position check on scroll/resize/hashchange/load (last tab lit at page bottom, first tab default at top). Tab clicks are intercepted in-page (`preventDefault` + `scrollIntoView` + `replaceState`) so they scroll smoothly and update the hash without reloading, including inside raw-HTML preview wrappers. |
| **Preview round 4b correction** | Client review clarified that the whole-site sidebar was not intended. The **top navigation bar is restored** (Home, About, Services dropdown, Projects, Contact + Request a quote) and is fixed with the scroll behaviour: scrolling down 30 px slides it up slowly (0.8 s); it returns when scrolling back up 30 px or within 30 px of the top. The **Services page's section tabs** (Scaffolding, Cranes, AI equipment, Consultations, Custom works, How we work, FAQ) are now a **vertical sidebar** beside the service content (sticky on desktop with scroll-spy; horizontal scroll row on mobile). Cranes sub-tabs and the removed Publications/Cranes pages are unchanged. |
| **Preview round 5 tweaks** | **Terms & Conditions page rebuilt**: the embedded PDF iframe (which showed raw `%PDF-1.4 …` source in previews/mobile) is replaced by the full agreement as semantic HTML — preamble, order of precedence, 26 sections, 94 numbered clauses, ~6,400 words, definitions in bold — with a linked 27-item contents sidebar and Download PDF / Open in new tab buttons kept. **CSS inlined** into every page (`tools/inline_css.py`, `<style data-inline-css="assets/css/main.css">`) so the first paint is styled with zero external CSS request (no unstyled flash on page changes). |
| **Preview round 3 tweaks** | Hero H1 is now **"Professional Metal Scaffolding Sale & Rental and Crane Dealership"**; hero fills the first viewport (`min-height: calc(100svh − header)`) with a scroll-down arrow linking to `#stats`, the stats strip lost its top rule (no line at the fold) and gets a compact-height variant for ≤ 800 px-tall desktop viewports. **All `position: sticky` removed** (header, services sub-nav, services photo panel, Why-Proficiency image, legal sidebar); mobile close button becomes fixed while the menu is open. **Load-in delay removed** (1.2 s ease starts immediately on entering view, no stagger; debounced scroll fallback retained). Right-side emptiness fixed: About's three commitments now use a 3-column `.process-grid--3` (no empty 4th column); agency-card, leader, FAQ, media-contact and team-note text fill their columns; the About team block is redesigned as photo + "On site / Briefed before every lift." note column with three facts. Mailto fallback is no longer exercised by tests (Netlify Forms POST path is the tested flow). |

---

## 1. Old site → new site map

| Old page (Google Sites) | New file | Notes |
|---|---|---|
| `/home` | `index.html` | Rebuilt as editorial hero, compact client logo carousel ("Trusted by Hong Kong's construction leaders", directly under the hero), **Our Services** (five-panel expanding photo rail, second `.section`), **Featured Projects** directly under it as two alternating orange pop-out rows sliding in from their own sides (Kai Tak Sports Park + City of Dreams), agencies section, "Why Proficiency" (Experience / Efficiency / Excellence), track record list, charter CTA. The old stats strip is deleted. |
| `/about-us` | `about.html` | Story, three commitments, agencies (SCAFOM-RUX, Wolffkran), leadership (Richard Kwan, Harry Kwan, John Ho). |
| `/our-services` | `services.html` | Five services with anchor sub-nav + scroll-spy, four-step process, six-question FAQ. |
| `/our-services/cranes-on-sale` | `services.html#cranes-on-sale` | **Merged into Services** as the "Cranes on sale" sub-tab (round 4): two Liebherr 200 EC-H 10 Litronic listings (2013 and 2012), comparison table, self-hosted catalogue PDF. Old URL 301-redirects here. |
| `/past-projects` | `projects.html` | 15 photographs in a filterable gallery (Scaffolding 10 · Cranes 5 · Overseas 3) with lightbox. |
| `/publications` | — (removed; 301 → `services.html#ai-equipment`) | Page removed at client request (round 4). The old 4S summary no longer has its own page; 4S equipment remains covered under Services §03. Old URL 301-redirects. |
| `/contact-us` | `contact.html` | Quotation request form with validation, direct contact channels, office + warehouse details, two embedded maps. |
| `/legal-declaration` | `legal.html` | Clauses A–G, copy-edited, last-updated date retained. |
| `/TC` (Google Drive PDF) | `terms.html` | Rendered as **full HTML** (preamble, order of precedence, 26 sections, 94 clauses) with a linked contents list and Download PDF / Open in new tab buttons; PDF saved at `assets/docs/Proficiency_HK_Terms_and_Conditions.pdf` (no iframe). |
| — | `404.html` | New "page not found" page. |
| — | *(removed)* | `cranes.html` and `publications.html` were deleted in round 4; see the revision log and `netlify.toml` redirects. |
| Google Sites header/footer | Shared markup in every page | Recreated as an interactive header (not sticky), mobile menu with Services sub-links, charcoal footer. |

---

## 2. Copy carried over and where it lives

### 2.1 Home (`index.html`)
| New slot | Source on old site | Treatment |
|---|---|---|
| Hero headline "Professional Metal Scaffolding Sale & Rental and Crane Dealer" — "Metal Scaffolding" and "Crane Dealer" extra-bold (weight 800) and, since round 15, the only words shown on the hero (white, heavy drop shadows, left/right halves), with "Professional " and " Sale & Rental and " kept as sr-only spans so the full title stays in the H1; "Dealer" replacing "Dealership" (client-specified, round 8; round 3 wording: "…and Crane Dealership"; earlier draft: "The scaffolding and cranes behind Hong Kong's biggest builds.") | Old hero: "PROFICIENCY (HK) Ltd. / Professional Crane & Scaffolding Solutions / Proudly served for over 30 years" + "Build Hong Kong's Future Together With Us" | Rewritten around the concrete value proposition; "30 years" claim reconciled with 2004 founding (see §5.3). |
| Hero lede | About + home: "Quotations and detailed scaffolding methods statements can be provided within 24 hours… both small and large scale"; "can initiate services as early as 1 day after order confirmation subject to contract" | Condensed, typos fixed; went through the hero lede / `.hero__note` proof line (rounds 12–14) and was removed from the hero in round 15 (hero shows only the photos and the two words; the lead's About copy and CTA band carry the detail). |
| Hero caption | Past Projects: "The Construction of the City of Dreams in Macau using cranes (Kroll Cranes) provided by us" | Was the caption of the single split-hero photo; rounds 12–15 replaced that photo/caption with the full-bleed four-photo wall and the two shadowed words. No caption sits on the photo wall itself; clicking a photo opens the frosted project dossier (`#hero-detail`, 19 Dec 2026) with representative profile copy (name, project time, service type, location, sector, three details) — see revision log and §5 item 15. |
| Stats: 20+ yrs · 24h · 2 agencies · 200t | About: "established in 2004 … over 20 years"; Home: "full quotations within 24 hours"; About/Services: SCAFOM-RUX sole agent, Wolffkran only agent (Kroll removed Dec 2026); Past Projects: "close to 200 tons of scaffolding material" | Removed from the home page at client request (18 Dec 2026); the underlying facts remain in About, Services and the CTA copy. |
| Client logo carousel (10 contractors) | Home "Trusted by Local Construction Leaders" | Borderless `.logo-carousel` directly under the hero: Leighton, Build King, Dragages Hong Kong, Hip Hing, Sun Hung Kai Properties, Sunley, CRBC, The Hong Kong Jockey Club, CLP and Kent's Construction & Engineering (Paul Y. and New World Construction removed 19 Dec 2026); optically sized logos, greyscale at rest, full colour + 1.1× scale on hover; seamless pausable marquee with a wrapped static grid fallback (5×2 wide, 4 per row 981–1180 px, 2 columns ≤ 980 px; reduced motion / no JS). |
| Agencies section (2 manufacturers) | Home "Our Partners" / About partner logos + Services copy | Two editorial columns (`.agency-card`) — retitled "Our Partners" (home); **Wolffkran first/primary on the left**, SCAFOM-RUX second; Kroll removed. |
| Experience / Efficiency / Excellence | Home "Why Choose Us?" copy | Copy-edited (fixed "Efficiencey", "extereme", "comprimising"); now numbered editorial rows with a real photo. |
| Services rail | Home "Our Core Services" (four cards) + Services page (five services) | Unified to five services in a five-panel expanding photo rail (`.svc-rail`): hover/focus grows the active panel to reveal its summary, title + photo always visible; stacked hairline list ≤ 980 px; all summaries visible without JS/reduced motion. |
| Kai Tak feature | Past Projects "Kai Tak Sports Park": "close to 200 tons … for the construction and maintainence", four "Our Works include" bullets | Rewritten and the four bullets kept verbatim in meaning. |
| Track record list | Projects + Home mentions (HK–Zhuhai–Macao Bridge, Central Kowloon Bypass, City of Dreams, The Parisian Macao, MTR Tung Chung East…) | Condensed index with sector descriptors. |
| Charter quote | Footer tagline: "We aim to provide the best construction support tailor fitted to your enquiries whilst also keeping costs in control." | Promoted to the serif pull-quote in the CTA band on every page ("tailor-fitted" hyphenated). |

### 2.2 About (`about.html`)
| New slot | Source | Treatment |
|---|---|---|
| Page title "Two decades keeping Hong Kong's sites safe and moving." | About Us opening paragraphs | Rewritten; all facts kept (2004, Hong Kong, 20+ years, AI products, safety consultations, trained team). |
| Story paragraphs | About Us paragraph 1–3 | Light copy-edit ("comprimising" → "compromising", "methods statements" → "method statements"); meaning unchanged. |
| Three commitments | About Us + Home: "We believe in quick and safe action"; "affordable … never compromising on quality"; 24-hour quotations | Structured as three numbered commitments. |
| Agencies | About Us partner logos + Services copy (SCAFOM-RUX sole agent; Wolffkran "German-swiss") | Two editorial columns; Kroll entry removed. |
| Leadership | About Us "Meet Our Main Experts" | Names/roles/bios kept; punctuation and grammar fixed ("pursing in the field of architecture" → "trained in architecture"). |
| Team photograph | Home / About: workers in orange vests | Captioned "Site briefings come first…" (supports the copy; no new factual claims). |

### 2.3 Services (`services.html`)
| # | New section | Source content kept |
|---|---|---|
| 01 | Metal scaffolding works | Sole agent SCAFOM-RUX; drawings + quotations ASAP → "within 24 hours"; list: metal falsework and formwork scaffolding; access platforms; noise-barrier / item-propping scaffolding; any other type. |
| 02 | Tower crane sales & services | Only agent in HK for Wolffkran (Kroll reference removed Dec 2026); "best products at the best prices"; flat-top/A-top tower cranes; crawler & mobile; gantry; others on enquiry; "over 30 years of expertise" in cranes retained; **added** "Luffing jib cranes" (see §5.6). |
| 03 | AI construction equipment | 4S regulation paragraph; products and brands: AI-Lift Tower Crane 4S Monitor System — Lighthouse Inno-Lab Ltd.; On-vehicle AI Pedestrian Detection System — Blaxtair; Light tower site energy generators — Luxtower; Battery & flywheel systems — Dumarey; others on request; sale and rental. |
| 04 | Site consultation services | Long-standing company, hundreds of projects; reports on planning/safety; crane erection, dismantling, positioning; advice on crane type; scaffolding erection, dismantling, design, positioning. |
| 05 | Custom works & enquiries | "customary works including steel structure manufacturing works, or any other custom request in relation to construction". **Added** illustrative bullets (see §5.7). |
| — | Process (new) | Built only from stated facts: enquiry → 24-hour quotation/method statement → order confirmation → mobilisation from 1 day after confirmation, subject to contract. |
| — | FAQ (new) | Six answers assembled from existing facts (24h quote; 1-day mobilisation; agencies; crane types + in-stock Liebherr units; 4S equipment; Hong Kong + Macau/Europe work). |

### 2.4 Cranes (`cranes.html`)
- Intro: "The following list are the cranes for which we have in stock at our yard. We would be able to sell such cranes to you immediately upon enquiry."
- Listing 1: **Liebherr 200 EC-H 10 Litronic®** — Manufacturer Liebherr; Year 2013; Max height 60 m; Max boom 60 m; Max load (@60 m) 2650 kg.
- Listing 2: identical except **Year 2012**.
- Original "↓Download Catalouge" (Google Drive) → local `assets/docs/Liebherr_200_ECH_10_Litronic_Catalogue.pdf` ("Download catalogue (PDF, 1.1 MB)").
- Original "Enquire Pricing" → `contact.html?service=crane-sales&crane=…` (pre-fills the form).
- Comparison table and "more cranes" band derived from the Services crane copy + T&C definitions.

### 2.5 Projects (`projects.html`)
| # | Title | Caption (from old site) | New asset | Tags |
|---|---|---|---|---|
| 1 | Truss Jacking Tower access scaffold | "Provision of our Scaffolding for the Truss Jacking Tower" | `kai-tak-truss-jacking-tower.jpg` | scaffolding |
| 2 | The Parisian Macao | "The Construction of the Parisian Macau using cranes (Wolffkran) provided by us" | `parisian-macau-wolffkran.jpg` | cranes, overseas |
| 3 | Hanging platform under the walkway | "Hanging Platform for maintainence under walkway" | `kai-tak-hanging-platform.jpg` | scaffolding |
| 4 | City of Dreams, Macau | "The Construction of the City of Dreams in Macau using cranes (Kroll Cranes) provided by us" | `city-of-dreams-kroll.jpg` | cranes, overseas |
| 5 | Kai Tak Sports Park under construction | Kai Tak paragraph ("close to 200 tons…") | `kai-tak-aerial.jpg` | scaffolding |
| 6 | City of Dreams — tower cranes | Same project, second photograph | `city-of-dreams-tall.jpg` | cranes, overseas |
| 7 | Gantry crane for a sub-contractor | "Provision of a Gantry Crane to a sub-contractor" | `gantry-subcontractor.jpg` | cranes |
| 8 | Tsing Yi Data Centre wall maintenance | "Tsing Yi Data Centre Wall Maintenance" | `tsing-yi-data-centre.jpg` | scaffolding |
| 9 | Portal Gantry access platform | "Provision of our scaffolding for the Portal Gantry" | `kai-tak-portal-gantry.jpg` | scaffolding |
| 10 | Reproping | "Reproping" | `reproping.jpg` | scaffolding |
| 11 | Central Kowloon Bypass | "Gantry Crane used in construction of the Central Kowloon Bypass" | `central-kowloon-bypass-gantry.jpg` | cranes |
| 12 | Access scaffold for Truss C assembly | "On the right is a photo of the access scaffolding we provided for the assembly of truss C." | `kai-tak-truss-c-scaffold.jpg` | scaffolding |
| 13 | MTR Tung Chung East noise barriers | "MTR Tung Chung East Noise Barriers" | `mtr-tung-chung-noise-barrier.jpg` | scaffolding |
| 14 | Suspended staircase | "Suspended Staircase" | `suspended-staircase.jpg` | scaffolding |
| 15 | TMCLK — North Venture Shaft | "TMCLK - North Venture Shaft - Walkway Access Scaffold" | `tmclk-north-venture-shaft.jpg` | scaffolding |

Captions were lightly copy-edited for grammar; one-sentence descriptors were added where the old caption was only a label (items 8, 10, 13, 14, 15). The photo-to-caption pairing for the old "Other Projects" block was verified against the live page layout.

### 2.6 Publications (`publications.html`)
- Old page contains only: "News & Publications" → "Comments on the new 4S regulations" → "The Hong Kong" (the body is truncated on the live site — see §5.1).
- New page: one featured publication card with title, a summary built strictly from the Services AI-equipment copy, a clearly labelled note that the full commentary is available on request, and a media-contact strip (Richard Kwan, CEO).

### 2.7 Contact (`contact.html`)
| Detail | Old source | New location |
|---|---|---|
| Office phone +852 2660 6547 | Contact page "Our Office" | Primary office number (tel link) |
| +852 2690 0133 | Footer of every old page | Listed as "General enquiries" + footer (see §5.2) |
| Email rk123@pfitnet.com (Richard Kwan) | Contact page + footer | Contact page + footer + form recipient |
| CC harry@pfitnet.com (Harry Kwan) | Contact page | Contact page + form CC |
| WhatsApp +852 6336 6287 (Harry Kwan) | Contact page | Contact block, CTA bands, form alternative |
| Office address | Footer + contact | Contact, footer, JSON-LD, map |
| Office hours (Mon–Fri 10:00–18:00, lunch 13:00–14:00; Sat 10:00–13:00) | Contact page | Contact + map card + JSON-LD |
| Warehouse address: No. 3 Kam Tin Road, Shek Kong, New Territories | Contact page | Contact + map card |
| Warehouse hours: "Irregular" | Contact page | "Working hours: irregular — please call ahead before visiting." |
| Map coordinates | Old contact page embeds (`22.286735,114.192099` office; `22.436748,114.096559` warehouse) | Two lazy Google Maps iframes, grayscale until hover |
| LinkedIn / Facebook | Old footer | Footer icons + contact block |

### 2.8 Legal (`legal.html`) & Terms (`terms.html`)
- Legal Declaration clauses A–G carried over with spelling/grammar corrections only (e.g. "prohibitted" → "prohibited", "consents to be bound under" → "agrees to be bound by"). Date kept: 5 May 2026.
- Terms & Conditions: old `/TC` page embedded Google Drive file `1sg9dbCv9zAQ2_GLMKe-7aniI1fN5CKir`; downloaded as `assets/docs/Proficiency_HK_Terms_and_Conditions.pdf` (15 pages, v1.7.1, effective 18 August 2026; supersedes the former pfitnet.com/TC terms). The new page reproduces the complete document as HTML (extracted with `pdftotext`, word-for-word verified: 6,464 extracted words vs 6,463 rendered, the only difference being heading numbering punctuation) with the PDF kept for download.

---

## 3. Copy-editing log (old → new)

| Old text | New text |
|---|---|
| "Efficiencey" | "Efficiency" |
| "extereme efficiency" | (dropped; "fast turnaround") |
| "comprimising on the quality" | "compromising on the quality" |
| "verify the site planning … subject to your request" | "reports on whether your site planning or safety is up to standard" |
| "dismanttle" | "dismantling" |
| "equipement" | "equipment" |
| "maintainence" / "maintence" | "maintenance" |
| "pursing in the field of architecture" | "trained in architecture" |
| "Catalouge" | "Catalogue" |
| "Contact Metion : Whatsapp Message" | "WhatsApp us — Harry Kwan, Head Draftsman" |
| "30 years of experience … Efficiencey" mixed claims | See §5.3 |
| "+852 2690 0133" vs "+852 2660 6547" | See §5.2 |
| "SCAFOM-RUX ," spacing, "German-swiss", "Wolffkran and Denmark Crane Manufacturer Kroll" | "German manufacturer SCAFOM-RUX", "German-Swiss crane manufacturer Wolffkran and Danish crane manufacturer Kroll" |
| "Customary Works" (nav/footer) | "Custom works" (page title), original term kept in body copy |

---

## 4. Asset map

### 4.1 Photographs (originals captured from pfitnet.com → optimised files in `assets/img/`)
| New file | Source file | Dimensions | Used on |
|---|---|---|---|
| `hero-city-of-dreams.jpg` | 706ecc66d2c2 | 2000×1500 | Projects (retired from home hero in round 16) |
| `kai-tak-aerial.jpg` | a2d2f3241c31 | 2000×1333 | Home featured project, Projects, OG card |
| `scaffolders-sky.jpg` | 0ab2771ae3e6 | 955×628 | Former home hero photo (retired from home in round 16; file retained) |
| `central-kowloon-bypass-gantry.jpg` | 0ab9464285d8 | 1280×1078 | About story, Projects |
| `hanging-platform-service.jpg` | 0d6b58647ea4 | 768×774 | Home services 01, Services 01 |
| `city-of-dreams-cranes.jpg` | 686dcd43e5b9 | 1280×1290 | Home services 02, Services 02 |
| `ai-lifting-hook.jpg` | 5c30ee896f38 | 873×846 | Home services 03, Services 03 |
| `team-safety-briefing.jpg` | fe8b1175fab7 | 512×288 | Home services 04, Services 04, About |
| `kai-tak-truss-c-scaffold.jpg` | 499aba2b80e2 | 950×578 | Home services 05, Services 05, Projects |
| `liebherr-200ech-2013.jpg` | 5d5f63f51a8d | 640×438 | Cranes listing 1 |
| `liebherr-200ech-2012.jpg` | 094edad90111 | 1280×964 | Cranes listing 2 |
| `crane-hook-sunset.jpg` | 0fba9447dd26 | 1100×1209 | Publications |
| `kai-tak-truss-jacking-tower.jpg` | 0250dd8a3305 | 768×450 | Projects |
| `kai-tak-portal-gantry.jpg` | 8152379ebd40 | 1218×702 | Projects |
| `kai-tak-hanging-platform.jpg` | 3c13a25ae251 | 864×690 | Projects |
| `city-of-dreams-kroll.jpg` | e540a4bfe7cd | 1280×707 | Projects |
| `city-of-dreams-tall.jpg` | e3b4ea3737dc | 1200×1330 | Projects (retired from home hero in round 16) |
| `gantry-subcontractor.jpg` | d09e20092796 | 1280×707 | Projects |
| `parisian-macau-wolffkran.jpg` | 5a17dd4ff5aa | 718×924 | Home "Why Proficiency" (vertical photo), Projects |
| `tmclk-north-venture-shaft.jpg` | 2a6b771b610c | 1280×885 | Projects |
| `suspended-staircase.jpg` | 8e8d5de447a6 | 872×827 | Projects |
| `reproping.jpg` | 284dc6be5806 | 791×750 | Projects |
| `tsing-yi-data-centre.jpg` | e18a4301b94c | 1265×1200 | Projects (retired from home hero in round 16) |
| `mtr-tung-chung-noise-barrier.jpg` | 788d0114ad07 | 826×784 | Projects |

### 4.1b Hero wall photography (photos 3–4 Pexels License; photos 1–2 client-supplied replacements)

| Optimised file(s) in `assets/img/` | Source | Photographer / licence | Source page | Original size | Position |
|---|---|---|---|---|---|
| `hero-tall-scaffold-1.jpg` (+ `-480w`) | **Client-supplied replacement** (18 Dec 2026) | Client-provided image (pasted inline in chat) | — | 736×1309 | Hero column 1 — workers in hard hats fixing steel scaffolding on a concrete building under a dark cloudy sky (`object-position: 46% 50%`; replaces the earlier Pexels 12335028 scaffold-tower photo; old `-800w` variant removed) |
| `hero-tall-scaffold-2.jpg` (+ `-480w`, `-800w`) | **Client-supplied replacement** (18 Dec 2026) | Client-provided image (`Gemini_Generated_Image_268b81af25005640.jpeg` in Downloads) | — | 864×1152 (3:4) | Hero column 2 — high-rise facade with green-netted scaffolding under a dramatic cloudy sky (`object-position: 58% 50%`; replaces the earlier Pexels 33998579 scaffold-grid photo) |
| `hero-tall-crane-1.jpg` (+ `-480w`, `-800w`) | Pexels 30396647 | gottapics / Pexels License | https://www.pexels.com/photo/red-tower-cranes-at-a-construction-site-30396647/ | 1400×2099 (source photo) | Hero column 3 — cranes |
| `hero-tall-crane-2.jpg` (+ `-480w`, `-800w`) | Pexels 15178434 | Dylann Hendricks / Pexels License | https://www.pexels.com/photo/a-tall-tower-crane-15178434/ | 3648×5472 | Hero column 4 — crane |

Photos 3 and 4 are 1000×1500 (2:3) JPEGs with 480w and 800w variants for the `srcset`. Photo 1 is the client-supplied 736×1309 JPEG (quality 86, progressive) with a `-480w` (480×854) variant; `srcset` is 480w / 736w and `<img width="736" height="1309">` (the earlier 800w variant of the retired photo was deleted). Photo 2 is the client-supplied 864×1152 (3:4) JPEG (quality 86, progressive) with `-480w` (480×640) and `-800w` (800×1067) variants and `srcset` 480w / 800w / 864w; `<img width="864" height="1152">`. `object-position: 46% 50%` (photo 1) and `58% 50%` (photo 2) keep the workers and the green-netted scaffold columns in view in the narrow hero frames. The previous Pexels 12335028 and 33998579 stock photos were retired from hero columns 1–2 on 18 Dec 2026. The four earlier hero photographs (`scaffolders-sky.jpg`, `tsing-yi-data-centre.jpg`, `city-of-dreams-tall.jpg`, `hero-city-of-dreams.jpg`) remain in the repo for Projects / reuse.

### 4.1c Home Our Services placeholder photography (18 December 2026 — panels 03–05 Pexels License; panel 01 client-supplied replacement)

The five photo plates in the home **Our Services** rail (`.services-board` / `.svc-rail`) use better-looking stock placeholders for panels 03–05 and a client-supplied photo for panel 01; panel 02 (**Crane sales & rental**, `city-of-dreams-cranes.jpg`) is kept unchanged at the client's request. The new files are used **only on the home rail** — the Services page, About and Projects keep the original contextual project photos (`hanging-platform-service.jpg`, `ai-lifting-hook.jpg`, `team-safety-briefing.jpg`, `kai-tak-truss-c-scaffold.jpg`) and their captions.

| Home panel | New optimised files in `assets/img/` | Replaces on home | Source | Photographer / licence | Source page |
|---|---|---|---|---|---|
| 01 Metal scaffolding works | `service-metal-scaffolding.jpg` (+ `-480w`, `-800w`, `-1200w`) | `hanging-platform-service.jpg` | **Client-supplied replacement** (18 Dec 2026; 4032×3024 PNG upload — green-netted metal scaffolding on the CLP Power Shatin Centre facade) | Client-provided image | — (replaces the earlier Pexels 11788353 scaffold placeholder) |
| 02 Crane sales & rental | `city-of-dreams-cranes.jpg` (unchanged, + `-480w`, `-800w`, `-1200w`) | — | — | — | kept as-is |
| 03 AI construction equipment | `service-ai-equipment.jpg` (+ `-480w`, `-800w`, `-1200w`) | `ai-lifting-hook.jpg` | Pexels 8961008 | Mikael Blomkvist / Pexels License | https://www.pexels.com/photo/8961008/ |
| 04 Site consultations | `service-consultations.jpg` (+ `-480w`, `-800w`, `-1200w`) | `team-safety-briefing.jpg` | Pexels 8961146 | Mikael Blomkvist / Pexels License | https://www.pexels.com/photo/a-man-and-woman-wearing-safety-helmets-8961146/ |
| 05 Custom works | `service-custom-works.jpg` (+ `-480w`, `-800w`, `-1200w`) | `kai-tak-truss-c-scaffold.jpg` | Pexels 2381463 | Pavel Chernonogov / Pexels License | https://www.pexels.com/photo/man-welding-metal-bars-2381463/ |

Placeholders 03–05 are 1800×1200 (3:2) JPEGs (quality 78, progressive) with `-1200w` (1200×800), `-800w` (800×533) and `-480w` (480×320) variants; their `<img>` tags use `width="1800" height="1200"`. Photo 01 is the client-supplied 1800×1350 (4:3) JPEG (quality 74, progressive) resized from a 4032×3024 PNG, with `-1200w` (1200×900, q74), `-800w` (800×600, q78) and `-480w` (480×360, q82) variants; `<img width="1800" height="1350">` and the same 480w / 800w / 1200w / 1800w `srcset`. All four use `sizes="(max-width: 980px) 160px, 480px"` and `object-fit: cover`; `.svc-panel--scaffolding .svc-panel__media img` uses `object-position: 26% 50%` to keep the green-netted scaffolding, CLP logo and sign in the narrow closed/open/square frames (the other three sit well at 50% 50%). Swap in real project photography here when available.

### 4.2 Logos and brand marks
| New file | Source | Notes |
|---|---|---|
| `logo-mark.png` (curated logo files also archived in `tools/logo-sources/`) | Icon cropped from old 180×180 site icon (2105d038b0fb) | Header mark + rebuilt favicons: `favicon-32.png`, `apple-touch-icon.png`, `icon-192.png`, `icon-512.png` |
| `og-image.jpg` | Built from `kai-tak-aerial.jpg` | 1200×630 social card |
| `logos/scafom-rux.png` | **Official** scafom-rux.com `logo.svg` (white wordmark recoloured navy `#152A52` for white backgrounds, rasterised) | Sole Hong Kong agent — agencies card (home + About) |
| `logos/wolffkran.png` | **Official** wolffkran.com `logo.svg` (red box wordmark, rasterised 2×) | Only Hong Kong agent — agencies card (home + About) |
| `logos/leighton.png` | **Official** leightonasia.com header logo `la-header_2026.png` (replaced the old vertical square logo) | Client logo wall |
| `logos/build-king.png` | **Official** buildking.hk `logo.png` (307×105) | Client logo wall |
| `logos/dragages.png` | **Official** dragageshk.com `logo_black.png` (transparent banner, trimmed) | Client logo wall |
| `logos/hip-hing.png` | **Official** hiphing.com.hk `logo.svg` (rasterised 2×) | Client logo wall |
| `logos/sun-hung-kai-properties.png` | **Wikipedia** `Sun Hung Kai Properties (logo).svg` (rasterised 2×) | Client logo wall |
| `logos/crbc.png` | **Wikipedia** `CRBC_Corporate_Logo.png` (432×197 after trim, white made transparent) | Client logo wall (added 19 Dec 2026) |
| `logos/hkjc.png` | **Official** hkjc.com header logo `HKJC-Logo-Desktop_default_svg.svg` (rasterised 4×) | Client logo wall (added 19 Dec 2026) |
| `logos/clp.png` | **Wikimedia Commons** `CLP logo.svg` (white background circle removed, rasterised 4×) | Client logo wall (added 19 Dec 2026) |
| `logos/kents.png` | **Official** kents.hk `blk-1.png` (215×43, trimmed) | Client logo wall (added 19 Dec 2026) |
| `logos/sunley.png` | Captured legacy logo (no official site found) | Client logo wall |
| ~~`logos/kroll.png`~~ | Deleted — Kroll Cranes is no longer an agency | — |
| ~~`logos/new-world-construction.png`~~, ~~`logos/paul-y.png`~~ | Deleted 19 Dec 2026 at client request | — |
| `logos/leighton.png`, `build-king.png`, `dragages.png`, `hip-hing.png`, `crbc.png`, `sun-hung-kai-properties.png`, `hkjc.png`, `clp.png`, `kents.png`, `sunley.png` | Home client logos | Trimmed, white made transparent |

### 4.3 Documents
| New file | Source |
|---|---|
| `assets/docs/Proficiency_HK_Terms_and_Conditions.pdf` | Google Drive file `1sg9dbCv9zAQ2_GLMKe-7aniI1fN5CKir` embedded on `/TC` |
| `assets/docs/Liebherr_200_ECH_10_Litronic_Catalogue.pdf` | Google Drive file `1E1dqSu1l7X7EpiyilTqyWaQ2a_70kjbN` linked as "Download Catalouge" |

### 4.4 Fonts (self-hosted, Google Fonts, SIL Open Font License)
- `assets/fonts/archivo-normal.woff2` — Archivo variable (wght 100–900, wdth 62–125). **The only typeface on the site.**
- ~~`instrument-serif-normal.woff2`, `instrument-serif-italic.woff2`~~ — removed at client review (17 Dec 2026); all previous serif usages (charter quote, stats, numerals, clause letters, TOC numbers, 404 numeral, mobile-nav numerals) now use Archivo.

---

## 5. Discrepancies and items for the client to confirm

1. **Publications page removed (round 4) and broken at source.** The live page showed only the title "Comments on the new 4S regulations" and the fragment "The Hong Kong". The new site has no Publications page; `/publications` redirects to the AI equipment section. If the article is ever completed it would need a new home (e.g. a section under Services).
2. **Two phone numbers.** Every old footer shows `+852 2690 0133`; the Contact page shows "Our Office: +852 2660 6547". Both are published on the new site — `2660 6547` as Office and `2690 0133` as General enquiries — but one may be a fax or obsolete. **Confirm which to keep.**
3. **Experience claims.** Home said "Proudly served for over 30 years" and "over 30 years of expertise" for cranes, while About says the company was established in 2004 with "over 20 years" of service. The new site uses "Established 2004 / 20+ years" and keeps "over 30 years of expertise in the sale and use of cranes" only in the crane section (which may refer to the team). **Confirm the preferred figure.**
4. **Crane catalogue.** The old "Download Catalouge" link pointed to a Google Drive PDF titled *Liebherr Cranes, Material & Telehandlers — Crane.Market* (a third-party reseller document). It is now self-hosted and shared by both listings. **Confirm you have the right to redistribute it, or supply an official Liebherr datasheet.** Both listings use the same catalogue because the old site linked the same file for both.
5. **"AI construction equipment".** The original wording is retained throughout. If the preferred industry term is "AI-enabled construction equipment" or "construction technology", it can be changed globally.
6. **"Luffing jib cranes"** was added to the sales/rental list in Services §02 and the FAQ; the old Services page did not mention it, but the current Terms & Conditions (clause 10) explicitly covers luffing jib cranes. Remove if not offered.
7. **Custom works bullets.** The old copy mentions steel structure manufacturing and custom construction requests only. The new page adds two illustrative bullets ("Bespoke access and hanging platforms", "Other construction requests, assessed on enquiry") — **confirm or remove**.
8. **Leadership bios** were lightly expanded: Richard "first point of contact for quotations and new enquiries", Harry "leads our drawing office and handles WhatsApp enquiries", John works "from our Shek Kong yard". These are consistent with the old contact page; adjust if inaccurate.
9. **Warehouse hours** were "Irregular". The new page reads "Working hours: irregular — please call ahead before visiting."
10. **Terms & Conditions PDF** lists Company Registration No. `34685931-000-06-26-4` and effective date 18 August 2026 — check these are current before publishing.
11. **Social links** point to `linkedin.com/company/pfitnet` and `facebook.com/ProficiencyHK` (as on the old site).
12. **Production domain.** OG tags, JSON-LD, `sitemap.xml` and `robots.txt` assume the site is served at `https://www.pfitnet.com/`. Update them if the first deployment uses a different domain (e.g. the GitHub Pages preview URL).
13. **Kroll Cranes (removed as agency, 17 Dec 2026).** All agency claims and the Kroll logo were removed per instruction. Historical project captions still read "Kroll cranes supplied by Proficiency" / "using Kroll cranes" for the City of Dreams (home hero, services index caption, services section figure, track record meta, three Projects entries and the related image file name `city-of-dreams-kroll.jpg`). These describe past crane supply, not a current agency — tell us if you want those removed too.
14. **Logo usage.** Newly sourced logos (Leighton, Build King, Dragages, Hip Hing, The Hong Kong Jockey Club, CLP Group, Kent's Construction & Engineering, SCAFOM-RUX, Wolffkran) come from public websites/Wikimedia Commons and Wikipedia assets for identification of clients and agencies; confirm the company is comfortable displaying them and that each relationship is still current. New World Construction and Paul Y. Engineering were removed from the carousel on 19 Dec 2026 at client request.
15. **Hero project dossier copy (19 Dec 2026).** Clicking a hero photo opens one of four representative profiles written to match the photographs: Concrete Frame Access Scaffold (Kowloon, 8–10 weeks), Tower Façade Maintenance Scaffold (Hong Kong Island, 12–14 weeks), Twin Tower Crane Package (Kowloon, 18 months) and Luffing-Jib Crane for Tight Sites (Hong Kong, 12–14 months), each with service type, sector, three numbered scope bullets and a link to the matching Services section. The photographs are representative (photos 1–2 client-supplied, photos 3–4 Pexels Licence), so the project names, locations, durations and scope bullets are **illustrative placeholders**, labelled "Representative project profile" in the panel. Confirm they are acceptable as typical examples, or replace them with real project names, programme durations and facts in `HERO_PROJECTS` (`assets/js/main.js`) plus the matching `zh-HK` / `zh-CN` entries in `assets/js/i18n.js`.

---

## 6. Unused or omitted items

- A ninth client logo on the old home page (229×79 px) could not be captured — it may have been removed from the live DOM. Omitted.
- Old Google Sites "Search" control, "Report abuse", "Page updated" and the mobile duplicate navigation were dropped.
- Old hero slogans ("Guaranteed Satisfaction / Quality Solutions / Affordable Works") were folded into the copy rather than kept as a three-card row.
