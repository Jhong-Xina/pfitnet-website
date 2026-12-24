# Proficiency (HK) Limited — website

A ground-up rebuild of **www.pfitnet.com** for Proficiency (HK) Limited — metal scaffolding, crane sales & rental, AI construction equipment and site consultation services in Hong Kong (established 2004).

- **Design direction:** Swiss-industrial editorial on one consistent paper background — white in light mode, near-black in dark mode. Warm-grey ink, safety orange used sparingly, **Archivo** for Latin/numerals plus self-hosted **Noto Sans HK / SC** subsets for Chinese localisation (Noto Sans HK/SC UI subsets render the language switcher), hairline rules, sharp corners, real project photography shown in frames that match their orientation, and a 1.2 s scroll-triggered load-in (no delay) for every section. No tinted section bands, no display serif, nothing sticky. The home hero fills the first viewport with a scroll-down arrow. Section top padding is tight; CSS is inlined into every page so the first paint is already styled (no unstyled flash on navigation).
- **Navigation:** top navigation bar — Home, About, **Services** (hover/click/keyboard dropdown with the five services + Cranes on sale), Partnership, Projects, Contact, a **light/dark mode toggle** and a **language switcher** (English · 繁體中文 · 简体中文). It is fixed to the top and interactive: scrolling down 30 px slides it up out of view slowly (0.8 s); it returns when scrolling back up 30 px or when the page is within the first 30 px of the top. On mobile (≤ 980 px) the bar shows brand + hamburger; the menu holds the nav links plus the theme toggle and language control. **Theme** defaults to light mode and persists the visitor's toggle choice in `localStorage("pf-theme")` (applied before first paint). **Language** persists in `localStorage("pf-lang")`: Home, About, Services, Partnership, Projects, Contact, 404 and the shared header/footer are fully translated client-side via `assets/js/i18n.js`; Terms and Legal keep their body text in English with a translated notice. **Cranes live inside Services** in the Services tab sidebar as a sub-tab (Crane sales & rental | Cranes on sale) — there is no separate Cranes page; **Publications** has been removed.
- **Stack:** hand-written static HTML, one CSS file, two vanilla-JS files (`assets/js/i18n.js` for theme + localisation, `assets/js/main.js` for interactions). No build step, no framework, no external dependencies except lazy Google Maps embeds. Deploys on Netlify (configured via `netlify.toml`), GitHub Pages, Cloudflare Pages or any static host.
- **Pages (9):** Home, About, Services (includes the Crane sales & rental / Cranes on sale sub-tabs), Partnership (sole Hong Kong agent for Wolffkran), Projects, Contact, Legal Declaration, Terms & Conditions (full HTML text + PDF download), 404.
- **Last pushed preview:** https://jhong-xina.github.io/pfitnet-website/ (reflects the last commit pushed to `main`; local changes since then are not deployed yet).

---

## Repository layout

```
.
├── index.html              Home — hero: four tall portrait photographs inset in a white frame with a staged CSS load-in (SVG wordmark draw-on → accelerating 3D pull-back → paired slide-in) and "Metal / Scaffolding" + "Tower Crane / Dealer"; clicking a photo opens the **full-screen frosted project dossier** (`#hero-detail`, fixed inset 0 above the navbar, backdrop blur over a full-viewport glass sheet): full photo, project name, client (where supplied) / project time, service type, location, sector, three details, service CTA, highlighted orange Close button + Next, light/dark frosted glass, zh-HK/zh-CN; gentle hover pop; then Clients carousel → Our Services expanding photo rail → Featured Projects (two orange pop-out boxes) → Other project references → Our Partners → CTA
├── about.html              About us — story, 3-column commitments, agencies, leadership + "On site" team block
├── services.html           5 services with a vertical tab sidebar (01 Scaffolding … 07 FAQ, sticky on desktop, horizontal scroll row on mobile) + scroll-spy; Cranes block has sub-tabs: Crane sales & rental | Cranes on sale (2 Liebherr listings + comparison table); process; FAQ
├── partnership.html        Wolffkran sole Hong Kong agency — feature with the Wolffkran logo and Parisian Macao photo, what sole agency means, track record and CTA
├── projects.html           Project gallery — photo-only 4-column masonry grouped by project (name in left column), generated from assets/img/projects/<folder>/ with lightbox
├── contact.html            Quotation form (Netlify Forms + fallback), contact channels, office + warehouse maps
├── legal.html              Legal declaration
├── terms.html              Terms & Conditions — full HTML text (preamble + 26 sections, 94 clauses) with linked contents and PDF download
├── 404.html                Not-found page
├── netlify.toml            Netlify config: publish dir, legacy 301 redirects, security headers/CSP, asset caching, docs-only build skip
├── AGENTS.md               Instructions for AI coding agents (never commit/push unless explicitly told)
├── assets/
│   ├── css/main.css        Design system source (inlined into every page by tools/inline_css.py)
│   ├── js/i18n.js          Theme (light/dark) runtime + zh-HK / zh-CN dictionaries, DOM translation, page titles/meta, language dropdown and mobile controls
│   ├── js/main.js          Hero photo dossier (full-screen frosted project sheet, highlighted Close, keyboard trap, i18n re-render), per-page scroll position memory, sidebar scroll behaviour, mobile nav, flyout, counters, service switcher, gallery lightbox, crane sub-tabs, FAQ, scroll-spy, form, section load-in
│   ├── fonts/              Self-hosted Archivo variable font (woff2, 88 KB) — the only typeface
│   ├── img/                Optimised photographs, logo-mark, favicons, og-image + logos/; projects/<folder>/ holds one folder per project for the Projects gallery
│   └── docs/               Terms & Conditions PDF, Liebherr 200 EC-H catalogue PDF
├── docs/
│   ├── RESEARCH.md         Design research: premium principles, AI-slop tells avoided, must-haves checklist
│   ├── HERO-RESEARCH.md    Top 50 rated hero sections, the full-bleed four-photo hero concept (rounds 12–16) and the Emil Kowalski taste-pass notes
│   ├── CONTENT-INVENTORY.md  Crawl results, old→new content map, copy-edit log, asset map, items to confirm
│   └── SEO-PRINCIPLES.md   178 SEO principles researched from Google/web.dev/schema.org + audit, changes applied and owner launch actions
├── tools/
│   ├── build_assets.py     Rebuilds optimised photos/favicons/OG card, responsive width variants and the curated logo set
│   ├── build_projects.py   Scans assets/img/projects/<folder>/ and regenerates the projects.html gallery, JSON-LD and photo count (Netlify runs it on deploy)
│   ├── build_hero_wordmark.py  Converts the home hero lockup (PROFICIENCY / (HK) LIMITED) from Archivo into inline SVG glyph paths (fontTools + brotli)
│   ├── inline_css.py       Inlines assets/css/main.css into every *.html (run after editing the CSS)
│   ├── seo_audit.py        Verifies metadata, canonicals, JSON-LD, headings, images, links, sitemap, robots, manifest and Netlify rules
│   └── logo-sources/       Curated high-quality logo files (official sites, Wikipedia SVG, captured legacy logos)
├── robots.txt · sitemap.xml · site.webmanifest · favicon.ico · .nojekyll
```

---

## Preview locally

```bash
cd pfitnet-website
python3 -m http.server 8080
# open http://localhost:8080
```

Any static server works. Opening `index.html` directly from disk also works except the map iframes and PDF embedding, which browsers restrict on `file://`. On `file://` (or any host that does not handle the form POST) the contact form automatically falls back to composing an email + WhatsApp message.

---

## Deploy on Netlify

The repository is already configured for Netlify — there is **no build command** and the publish directory is the repository root.

### Option A — connect the GitHub repo (recommended)

1. In Netlify: **Add new site → Import an existing project → GitHub → `Jhong-Xina/pfitnet-website`**.
2. Leave **Build command** empty and **Publish directory** as `.` (these come from `netlify.toml`).
3. Deploy. Every subsequent push to `main` triggers a new deploy — remember the repo policy in `AGENTS.md`: **only push when you intend to deploy** (Netlify build minutes are limited).

### Option B — Netlify CLI from this folder

```bash
npx netlify-cli login
npx netlify-cli deploy --prod --dir .
```

### Option C — drag and drop

Go to https://app.netlify.com/drop and drag the whole `pfitnet-website` folder into the page. `netlify.toml`, redirects, headers and forms are picked up from the folder.

### What `netlify.toml` sets up

| Feature | Detail |
|---|---|
| **Build** | `publish = "."`, no build command. |
| **Legacy redirects (301)** | Old Google Sites and retired URLs → new pages: `/home` → `/`, `/about-us` → `/about.html`, `/our-services` → `/services.html`, `/our-services/cranes-on-sale`, `/cranes` and `/cranes.html` → `/services.html#cranes-on-sale`, `/past-projects` → `/projects.html`, `/publications` and `/publications.html` → `/services.html#ai-equipment`, `/contact-us` → `/contact.html`, `/legal-declaration` → `/legal.html`, `/TC` and `/tc` → `/terms.html`. |
| **Security headers** | `X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`, `Strict-Transport-Security`, and a Content-Security-Policy that allows only self-hosted assets, inline styles/JSON-LD, and Google Maps iframes. |
| **Caching** | `/assets/*` (fonts, images, CSS, JS, PDFs) cached for 7 days; HTML revalidates. |

> Netlify's default *Pretty URLs* may serve pages without `.html` (e.g. `/about`). The site's relative links work either way.

### Netlify Forms (contact page)

`contact.html` contains a static form named **`quote`** with `data-netlify="true"`, a hidden `form-name` field and a `bot-field` honeypot. On submit, `main.js` sends the entries to `/` with `fetch` (Netlify's AJAX pattern) and shows an inline success panel. No server code is needed.

**After the first deploy:**

1. Open **Netlify dashboard → Forms**. The form **`quote`** should be listed (if not, enable **Form detection** under *Site configuration → Forms* and trigger a redeploy).
2. Add recipients: **Forms → quote → Settings → Form notifications → Add notification → Email notification** → `rk123@pfitnet.com` (and `harry@pfitnet.com` as a second notification or via forwarding).
3. Submissions are stored under **Forms → quote** and can be exported as CSV; spam is filtered by the honeypot field.

If the POST is not handled (local preview, `file://`, another host, or a network error), the form **automatically falls back** to opening a pre-filled email to `rk123@pfitnet.com` (cc `harry@pfitnet.com`) and offers a WhatsApp version — so enquiries are never lost.

### Saving Netlify deploy credits

- **Only `main` deploys.** In Netlify keep the **Production branch = `main`**, set **Branch deploys = None** and **Deploy previews = Off** (*Site configuration → Build & deploy → Branches and deploy contexts*). Work-in-progress branches and pull requests then never consume build minutes.
- **Docs-only commits are skipped automatically.** `netlify.toml` sets a `build.ignore` command, so pushes that only touch `README.md`, `AGENTS.md`, `docs/`, `tools/` or `.gitignore` do not trigger a build.
- **Preview without Netlify.** Push work to a branch (e.g. `preview/rebuild-v2`), open a PR for the diff, preview locally with `python3 -m http.server`, or use the raw CDN preview link posted on the PR. Merge/push to `main` only when you actually want a new deploy.
- **Manual deploys when needed.** `npx netlify-cli deploy --prod --dir .` (or a drag-and-drop of the folder) deploys on demand without a Git-triggered build.
- **Do not push to `main` for small edits** unless you intend to publish — batch changes on a branch first (`AGENTS.md` records this rule for coding agents).

### Custom domain

Add `www.pfitnet.com` under **Domain management** in Netlify, point DNS at Netlify (or change nameservers) and let Netlify issue the HTTPS certificate. The canonical/OG URLs in the HTML, `sitemap.xml` and `robots.txt` already assume `https://www.pfitnet.com/` — update them if the final domain differs.

### GitHub Pages

The site still works on GitHub Pages unchanged (`netlify.toml` is simply ignored); the preview link at the top reflects the last pushed commit.

---

## Things to update before going live

1. **Content items marked for confirmation** — see [`docs/CONTENT-INVENTORY.md` §5](docs/CONTENT-INVENTORY.md). Most important: the **full text of "Comments on the new 4S regulations"** (the old page is truncated at source; the new page shows a summary plus a "full commentary on request" note).
2. **Production URLs** in meta tags, JSON-LD, `sitemap.xml`, `robots.txt` if the site does not end up on `https://www.pfitnet.com/`.
3. **Netlify form notifications** — add the recipient email(s) after the first deploy (above).
4. **Crane stock** — update the two listings in `cranes.html` (and the FAQ answer about in-stock Liebherr units in `services.html`) when units are sold.
5. **Kroll Cranes** — removed everywhere as an agency per instruction (stats, agencies, FAQ, footers, metadata, OG card). Historical project captions for the City of Dreams still mention Kroll cranes as the cranes supplied at the time; edit `index.html`, `services.html` and `projects.html` if those should go too.
6. **SEO launch checklist** — after deploying, verify Google Search Console (domain property + submit `sitemap.xml`), Bing Webmaster Tools, Google Business Profile (NAP/hours/categories), and Netlify primary domain + Force HTTPS. Full 178-principle research, applied changes and remaining owner actions are in [`docs/SEO-PRINCIPLES.md`](docs/SEO-PRINCIPLES.md); re-run `python3 tools/seo_audit.py` after editing HTML/CSS/schema.

---

## Editing guide

- **Colours, type, spacing** live in the `:root` token block at the top of `assets/css/main.css` — the single source of truth. The light theme uses the brighter orange set: `--accent #ff7e29` (marks, bars, photo boxes), `--accent-soft #ff9a55`, `--accent-ink #c8470a` (small accent text on white, AA), `--accent-btn #ff8a3d` with dark `--on-accent #1a1208` text on primary buttons (7.9:1). Never set white text on the bright orange. `html[data-theme="dark"]` overrides the same tokens (near-black paper, off-white ink, brighter `--accent-ink #ffa15f`) plus logo/map treatments; Chinese locales switch `--font-sans` to the Noto Sans HK / SC subsets via `html[data-lang]`. **After editing it, run `python3 tools/inline_css.py`** to refresh the inline `<style data-inline-css>` block in every page (the CSS is inlined so the first paint is always styled — no unstyled flash when navigating, including in raw previews). Keep `--paper` white in light mode and the generous section rhythm (`--section-top` 60–108 px, `--section-bottom` 76–132 px) so each section reads as its own block. Home hero: `<strong class="xbold">` marks the extra-bold (weight 800, no-wrap on ≥520 px) phrases.
- **Fonts:** Archivo (`assets/fonts/archivo-normal.woff2`) for Latin and numerals; Chinese localisation uses self-hosted Noto Sans HK / SC subsets (`noto-sans-hk.woff2` ~209 KB, `noto-sans-sc.woff2` ~185 KB, variable weight, subset to the glyphs in the dictionaries; only the active locale loads), plus tiny `noto-sans-hk-ui.woff2` / `noto-sans-sc-ui.woff2` subsets for the language-switcher option names. OFL licence in `assets/fonts/OFL-NotoSans.txt`. Do not add another display serif.
- **Hero wordmark SVG:** `tools/build_hero_wordmark.py` outlines `PROFICIENCY` / `(HK) LIMITED` from `assets/fonts/archivo-normal.woff2` into the 22 inline `<path>` glyphs between the `HERO-WORDMARK:START` / `END` markers in `index.html` (fontTools `instantiateVariableFont` at `wght=800, wdth=122` + `SVGPathPen`; requires `fontTools` and `brotli`). Rerun it after changing the wordmark text/type or `ROW_GAP_EXTRA`, then `python3 tools/inline_css.py` after any CSS change; the lockup stays decorative (`aria-hidden`) and the full H1 text is unchanged. Styling/animation (stroke drawing, paper fill, eased 3D pull-back, overlapping paired slide-in) lives in `assets/css/main.css` under the hero load-in block.
- **Header, mobile menu, footer and CTA band** are repeated in every HTML file (no templating). Top-nav items: Home, About, Services (dropdown), Partnership, Projects, Contact; set `aria-current="page"` on the matching desktop and mobile links. The header actions hold `.theme-toggle` (`data-theme-toggle`) and `.lang-switch` (`data-lang-switch`) on desktop; ≤ 980 px they move into `.mobile-controls` inside the hamburger menu. The header is fixed and gets `.is-away` (translateY(-100%), 0.8 s) from `main.js` after 30 px of downward scroll.
- **Theme & localisation:** the inline head script sets `html[data-theme]` (stored `pf-theme`, defaulting to light) and `html[data-lang]` (`pf-lang`) before first paint. `assets/js/i18n.js` owns the dictionaries (`zh-HK` / `zh-CN`, keyed by English source text), walks text nodes and `alt` / `aria-label` / `placeholder` / `title` / `data-title` / `data-caption` attributes while remembering originals, translates page titles + meta descriptions, and exposes `window.PFI18N.t()` / `.onChange()` for `main.js` dynamic strings (gallery status, lightbox, contact form status). Regions owned by JS carry `data-i18n-skip`; controls whose labels JS rewrites carry `data-i18n-dynamic`. `legal.html` / `terms.html` mark `<main data-i18n-skip>` and show `[data-lang-note]` when a Chinese locale is active.
- **Cranes** are not a separate page: they live in the Services page's `.cranes-block` (`id="cranes"`) as two sub-tabs — `#crane-services` (Crane sales & rental) and `#cranes-on-sale` (Cranes on sale, two Liebherr listings + comparison table). Deep links to `services.html#cranes-on-sale` open the second tab automatically.
- **Scroll position memory:** `main.js` (`initScrollMemory`) saves the page's scroll offset per `pathname + query` in `sessionStorage` under `pf-scroll:` keys (with an in-memory fallback when storage is blocked), throttled on scroll and flushed on `pagehide` / hidden tab. Reloading, browser back/forward or returning to a page in the same tab restores the offset instantly (temporarily overriding `scroll-behavior: smooth`, retrying while late content settles, and cancelling on the first wheel / touch / key / mouse input so it never fights the visitor). URLs with a `#fragment` skip the restore so anchor links always win. While restoring, `overflow-anchor` is suppressed on `<html>` so the 34 px `[data-anim]` load-in rise does not nudge the offset.
- **Section load-in:** `main.js` tags the content blocks of each `<section>` in `<main>` with `data-anim`; CSS eases them in over **1.2 s with no delay** once their top crosses the **3/4-from-the-top trigger line** (`rootMargin: 0 0 -25%`, threshold 0; the scroll fallback uses `0.75 × innerHeight`), so the load-in plays while the block is already on screen. Stat counters use the same line, and blocks taller than two viewports (`data-anim="fade"`, e.g. the legal document and services layout) fade without the 34 px rise so in-page anchors land accurately. The hero uses its own CSS animation and is skipped.
- **No sticky positioning:** the header, services sub-nav, services photo panel, Why-Proficiency image and legal sidebar all scroll normally. The home hero is `height: calc(100svh - header)` overflow-hidden with no scroll cue or copy — just the four-photo wall and the two shadowed words on top; the stats strip has no top rule so no line sits at the fold. About's three commitments use `.process-grid--3`; the team block pairs the photo with an "On site" note column. Reduced motion, disabled JavaScript and an observer-independent scroll fallback all leave content visible — and sections that have not been scrolled to stay unrevealed no matter how long a visitor waits.
- **Services dropdown:** markup lives in `.nav-item[data-nav-item]` inside `.site-nav` — `.nav-item__toggle` (`aria-expanded`, `aria-controls="services-menu"`) plus `.nav-menu`. Behaviour (hover intent, click, Escape, arrow keys, outside click) and the header hide-on-scroll logic (30 px thresholds, 0.8 s ease) are in `main.js`.
- **Services page tab sidebar:** `.svc-layout` is a two-column grid — `.svc-tabs` (sticky vertical list of 7 anchor links, `data-subnav` drives the scroll-spy) beside `.svc-content` (the sections). The highlighted tab always follows the section under the reading line (~35% down the viewport) while scrolling — not the tab last clicked: `main.js` computes it from section positions on scroll/resize/hashchange/load (and lights the last tab at the page bottom). Tab clicks are handled in-page (`preventDefault` + `scrollIntoView` + `history.replaceState`) so no reload happens. The active tab's label and number also enlarge (scale 1.3×, 0.32 s ease; 1.12× on the mobile row) so the current section stands out. On ≤ 980 px the tabs turn into a horizontal scrollable row above the content.
- **Images:** add to `assets/img/`, resize photos to ≤ 1600 px wide and include `width`/`height`/`alt`/`decoding="async"` attributes plus `srcset`/`sizes` when large; `tools/build_assets.py` generates the responsive `-480w`/`-800w`/`-1200w` JPEG variants and icons (Pillow; captured originals in `../pfitnet-research/images`). Below-fold images are lazy; hero/LCP images stay eager. Contact-page Google Maps iframes are click-to-load placeholders that create the iframe on demand (direct "Open in Google Maps" links are the no-JS fallback).
- **Projects gallery folders:** photos live in `assets/img/projects/<project-folder>/` (one folder per project; see `assets/img/projects/README.md`). Upload any `.jpg`/`.jpeg`/`.png`/`.webp`/`.gif` photos into a project folder to add them to that project's 4-column masonry group; the folder name becomes the anchor, an optional `title.txt` sets the visible project name, and `order.txt` sets display order (unlisted folders append alphabetically). `python3 tools/build_projects.py` (run automatically by Netlify on deploy — `netlify.toml` `[build].command`) regenerates the gallery markup between the `PROJECTS:START/END` markers in `projects.html`, the JSON-LD ItemList and the photo count. There are no captions, filters or dividers; only the project name in the left column. Run locally after adding photos, then `python3 -m http.server 8080`.
- **SEO & structured data:** each indexable page carries a self-canonical, robots directives, complete OG/Twitter tags and one JSON-LD `@graph` (LocalBusiness/Organization, WebSite, WebPage/AboutPage/CollectionPage/ContactPage, BreadcrumbList, Service/Product/Person/Place/ItemList). Page titles, descriptions and H1s are keyword-aligned; the home H1 remains the client-specified exact text. `sitemap.xml` includes image entries and accurate `lastmod`; `robots.txt` references it. Run `python3 tools/seo_audit.py` to check everything, and see [`docs/SEO-PRINCIPLES.md`](docs/SEO-PRINCIPLES.md).
- **Logos:** curated files live in `tools/logo-sources/` and are copied to `assets/img/logos/` by `tools/build_assets.py`. Client logos sit in the home `.logo-carousel` directly under the hero, to the right of the "Trusted by Hong Kong's construction leaders" heading in a compact horizontal band (`.trust__inner`; no intro copy, no pause button; title stacks above the carousel ≤ 720 px). Logos use `.logo--wide` / `.logo--tall` for optical sizing, stay in full colour at rest (1.1× scale on hover), and run a seamless 48 s marquee that pauses on hover and off-screen; in dark mode they sit on a light paper plate so the brand colours stay legible. Without JS or under reduced motion it falls back to a wrapped static grid (5×2 on wide desktops, 4 per row with the last pair centred at 981–1180 px, 2 columns ≤ 980 px). The Our Partners roster (home + About) uses `.agency-list` + `.agency-row`: role tag + logo left, name/discipline/summary/link right, whole row clickable, stacking ≤ 720 px.

---

## QA summary (December 2026, tested against a local Netlify simulator)

- **Layout:** no horizontal overflow at 1440 px, 820 px or 390 px across all 9 pages; one `h1` per page; no broken images, CSP violations or console errors.
- **Background:** computed background of every `<section>` and content panel on every page is white (transparent over white); only the footer is charcoal.
- **Fonts:** only Archivo is loaded; the nav dropdown, CTA statement, stat numerals and section numerals all render in Archivo.
- **Navbar:** Home link present on every page (desktop + mobile); Services dropdown verified for hover open/close, click toggle, outside click, ArrowDown/ArrowUp navigation, Escape with focus return; mobile menu includes Home first and six Services sub-links.
- **Section load-in:** below-the-fold sections stay hidden until scrolled into view, then fade/rise in over 1.2 s with zero delay (starts immediately); verified on stats, clients wall, agencies and CTA; disabled under `prefers-reduced-motion`; visible with JavaScript disabled; no global timer, so late scrollers still get the effect.
- **Hero & layout:** hero is exactly the screen below the fixed navbar (four-photo wall, round 16): four equal **tall portrait photographs** (photos 1–2 are client-supplied replacements — `hero-tall-scaffold-1.jpg` 736×1309 with 480w/736w variants and `object-position: 46% 50%`, `hero-tall-scaffold-2.jpg` 864×1152 (3:4) with 480w/800w/864w variants and `object-position: 58% 50%`; photos 3–4 are stock, Pexels License — `hero-tall-crane-1.jpg`, `hero-tall-crane-2.jpg`, 1000×1500 with 480w/800w `srcset` variants) inset in a **white frame** — `--hero-pad: clamp(28px, 4vw, 56px)` on left, right and bottom (`padding: 0 var(--hero-pad) var(--hero-pad)` → 56 px sides/bottom at 1440, 28 px at phones; wall height = hero height − bottom band, width = viewport − 2 × side band) — with **one larger uniform gap** between every photo (`--hero-gap: clamp(8px, 1.4vw, 22px)` → 20 px at 1440; photos 317×768 at 1440). Photos 1–2 link to `services.html#scaffolding`, photos 3–4 to `services.html#cranes`. The only overlay is the H1 (`pointer-events: none`, `inset: 0 var(--hero-pad) var(--hero-pad) var(--hero-pad)`, same 4-column grid and gap so each word centres on its half): visible words are just **Metal / Scaffolding** (left half) and **Crane / Dealer** (right half), each stacked on **two lines** with `<br>` ("Metal <br>Scaffolding", "Crane <br>Dealer" — the space before `<br>` is kept so `textContent` reads "Metal Scaffolding" / "Crane Dealer"), white, weight 800, `clamp(2.4rem, 6.6vw, 7rem)` on desktop/tablet (95 px at 1440) and `clamp(1.35rem, 7vw, 2.1rem)` on phones, with heavy multi-layer drop shadows — no glow/gradient; "Professional " and " Sale & Rental and " remain as `.sr-only` spans so `textContent` stays the full client title. Hovering a photo pops it up gently: `scale(1.03)` (`--pop-s`), brightness 1.05, inset highlight + deep two-layer shadow, `z-index: 4`, 450 ms `--ease-out`, gated behind `@media (hover: hover) and (pointer: fine)`; pressing drops it to 0.995; `:focus-visible` gets the pop + white outline; reduced motion resets z-index/transform/filter/shadow. Home hero load-in (hero only, CSS-only via `html.hero-intro` on `index.html`): an inline SVG lockup generated from Archivo by `tools/build_hero_wordmark.py` (`fontTools` instancer at `wght=800, wdth=122` + `SVGPathPen`; 22 glyph paths between `HERO-WORDMARK:START/END` markers in `index.html`, requires `fontTools` + `brotli`) with **PROFICIENCY** on top and **(HK) LIMITED** below, shifted so `(` begins under the `n` — only `ncy` horizontally overlaps `(HK)`, and `LIMITED` extends past the top line; `P`, `(HK)` and `L` are orange, the rest light grey. The rows sit 8 viewBox units further apart than the earlier 0.8 line-height lockup (`ROW_GAP_EXTRA = 8.0` in the generator; ≈ 11.9 px ink gap at 1440, 3.2 px at 390), keeping the `ncy`/`(HK)` horizontal overlap. Glyph drawing, ink fill and slide-ins ease with `--ease-in-out: cubic-bezier(0.65, 0, 0.35, 1)` (slow in, fast middle, slow out), while the pull-back uses `--ease-in: cubic-bezier(0.55, 0, 0.9, 0.55)` (slow start, then accelerating exit — no slow-out): each glyph traces its outline via `stroke-dashoffset` (250 ms, 38 ms stagger in reading order) while its fill inks from the paper colour and retires the stroke (230 ms starting 175 ms after the glyph starts); after a short hold, the lockup pulls away in 3D (`perspective: 900px`, 540 ms accelerating, to `translate3d(0, -6px, -600px) rotateX(13deg) rotateY(-7deg) scale(0.98)`, blur + opacity to 0); 80 ms later, at 1440 ms, the left pair of photos + "Metal Scaffolding" slide in from the left and the right pair + "Tower Crane Dealer" from the right (`∓50vw`, 900 ms, `backwards` fill so hover works afterward) — visibly entering while the lockup is still receding. Reduced motion shows the static hero immediately; CSS-only means it also works without JS. No CTA, lede, proof line, partner mark, meta, caption or scroll cue exists in the hero (the navbar carries the theme toggle and language switcher); no element uses `position: sticky`; rationale, top-50 study, photo credits and taste-pass notes are in [`docs/HERO-RESEARCH.md`](docs/HERO-RESEARCH.md) and the asset map in `docs/CONTENT-INVENTORY.md`;
- **Hero load-in (SVG draw-on + accelerating 3D pull-back):** inline SVG outline paths (fontTools instancer + SVGPathPen) trace each of the 22 glyphs with `stroke-dashoffset` (slow-in/fast-middle/slow-out `--ease-in-out`, 38 ms stagger), fill from paper colour and retire the stroke; rows sit 8 viewBox units further apart (`ROW_GAP_EXTRA = 8.0`); the 540 ms pull-back uses `--ease-in: cubic-bezier(0.55, 0, 0.9, 0.55)` (slow start, accelerating exit — ~17% progress at the midpoint, ~53% at 1800 ms); slide-ins start at 1.44 s (80 ms into the pull-back) and visibly enter while the lockup is still large and receding (left/right edges already 76 px in at 1754 ms, word opacity 0.68); exact `ncy`/`(HK)` overlap, two-line order, frame fit and no overflow verified at 1920/1440/820/390/360/320; dark palette, Chinese locale, reduced motion, CSS-only (no JS), hover pop and untouched other pages checked.
- **Forms:** Netlify POST path verified (payload includes `form-name=quote`, all fields, honeypot empty; success panel, form reset, WhatsApp link). The mailto fallback still exists for non-Netlify hosts but is intentionally **not** exercised by the test suite.
- **Other interactions:** mobile menu (focus, Esc, navigate), stat count-up, service hover/focus switcher, gallery lightbox (arrows, buttons, Esc), FAQ accordion, services scroll-spy, footer year.
- **Test totals (Netlify simulator):** 24/24 layout checks (8 pages × 3 widths) · 28/28 feature tests · 16/16 hero/spacing/animation checks · 18/18 top-bar/services-sidebar/cranes-tabs/padding checks · 7/7 inlined-CSS + HTML-terms checks · 20/20 interaction tests · 8/8 tab-sidebar scroll-spy checks · 8/8 hero-title/Our-Services-second/spacing checks · 17/17 home-refinement checks (centred stats, Our Partners/Wolffkran primary, Why Proficiency swap + vertical photo, Featured Projects orange boxes, brighter orange theme) · 23/23 round-10 checks (plain box-shadow, flush outer edge / no outer frame mirrored, slide-in from each side, 3/4 reveal line on sections, counters and About) · 67/67 full-bleed hero & taste checks (rounds 12–16: four equal tall portrait photos inset in a white frame (left/right/bottom), screen-minus-navbar fit at 6 desktop + 2 tablet + 4 phone sizes; larger uniform gaps; native 2:3 photos with 480w/800w srcsets; only "Metal Scaffolding" / "Crane Dealer" visible (white, heavy multi-layer shadows, no glow) with full H1 preserved in sr-only spans; words centred on the wall, each stacked on two lines; click-through to Services › Scaffolding / Cranes; gentle hover pop (scale 1.03) through the words with neighbour untouched and reset on leave; press feedback; one entrance; hover-gated and reduced-motion rules).
- **No FOUC:** every page loads with zero external `.css` requests — the stylesheet is inline, so first paint is styled (verified: all inline style sheets parsed with 300+ rules, no `<link rel="stylesheet">`).
- **Terms page:** full Terms & Conditions rendered as HTML (preamble + order of precedence + 26 sections, 94 clauses, ~6,400 words, 27 working contents links, PDF remains as download/open link) — no PDF iframe, so no raw-PDF gibberish in previews or on mobile.
- **Netlify config:** `netlify.toml` parsed successfully; redirects return 301 to the right targets; headers (CSP, security, cache) applied by the simulator.
- **SEO (December 2026):** `python3 tools/seo_audit.py` passes with 0 failures — unique titles/descriptions, canonicals, `index, follow, max-image-preview:large, max-snippet:-1` robots directives, full OG/Twitter cards, valid JSON-LD graphs on all six indexable pages, breadcrumb markup matching visible crumbs, descriptive H1/H2 structure, alt/width/height/decoding/srcset on all images, no broken internal links/anchors, image sitemap (32 entries with `lastmod`), web manifest + 48/96/192 favicons, apex→www and extensionless→`.html` 301s, and click-to-load maps. Local throttled mobile measurements: LCP 0.93–2.44 s, CLS 0–0.0023; home transfer cut from ~1.75 MB to ~0.52–0.60 MB and contact from ~3.9 MB/37 requests to ~245 KB/5 requests. Full research in [`docs/SEO-PRINCIPLES.md`](docs/SEO-PRINCIPLES.md).

---

## Credits and rights

- **Photography, client/manufacturer logos and the two PDF documents** originate from the current www.pfitnet.com and remain the property of Proficiency (HK) Limited or their respective owners. The Legal Declaration (clause D) notes that not all photographs are original to the company; confirm redistribution rights for any third-party image before publishing.
- **Logo sources (curated Dec 2026):** Leighton Asia (leightonasia.com), Build King (buildking.hk), Dragages Hong Kong (dragageshk.com), Hip Hing (hiphing.com.hk), The Hong Kong Jockey Club (hkjc.com), CLP Group (Wikimedia Commons `CLP logo.svg`), Kent's Construction & Engineering (kents.hk), SCAFOM-RUX (scafom-rux.com, recoloured navy for white backgrounds), Wolffkran (wolffkran.com) from official websites; Sun Hung Kai Properties from Wikipedia SVG; China Road & Bridge Corporation from Wikipedia `CRBC_Corporate_Logo.png`; Sunley from the captured legacy logo (no better source found). New World Construction and Paul Y. Engineering were removed at client request (19 Dec 2026).
- **Fonts:** Archivo via Google Fonts, SIL Open Font License 1.1.
- **Hero wordmark paths:** generated offline with [fontTools](https://github.com/fonttools/fonttools) (MIT) and brotli from the self-hosted Archivo variable font by `tools/build_hero_wordmark.py`; the drawing animation is CSS stroke-dashoffset on those inline SVG paths.
- **Icons:** drawn for this project as inline SVG.
