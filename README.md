# Proficiency (HK) Limited — website

A ground-up rebuild of **www.pfitnet.com** for Proficiency (HK) Limited — metal scaffolding, crane sales & rental, AI construction equipment and site consultation services in Hong Kong (established 2004).

- **Design direction:** Swiss-industrial editorial on one consistent white background. Warm-grey ink, safety orange used sparingly, **Archivo only** (single variable grotesque for display, UI and numerals), hairline rules, sharp corners, real project photography shown in frames that match their orientation, and a 1.2 s scroll-triggered load-in (no delay) for every section. No tinted section bands, no display serif, nothing sticky. The home hero fills the first viewport with a scroll-down arrow.
- **Navigation:** interactive navbar (scrolls with the page, not sticky) — Home, About, **Services** (hover/click/keyboard dropdown with the five services + Cranes on sale), Cranes, Projects, Publications, Contact — plus an accessible mobile menu with large targets and Services sub-links.
- **Stack:** hand-written static HTML, one CSS file, one vanilla-JS file. No build step, no framework, no external dependencies except lazy Google Maps embeds. Deploys on Netlify (configured via `netlify.toml`), GitHub Pages, Cloudflare Pages or any static host.
- **Pages:** Home, About, Services, Cranes on Sale, Projects, Publications, Contact, Legal Declaration, Terms & Conditions, 404.
- **Last pushed preview:** https://jhong-xina.github.io/pfitnet-website/ (reflects the last commit pushed to `main`; local changes since then are not deployed yet).

---

## Repository layout

```
.
├── index.html              Home — hero, stats, client logo wall, agencies, why us, services index, project feature, track record, CTA
├── about.html              About us — story, commitments, agencies, leadership
├── services.html           5 services, process, FAQ (in-page sub-nav with scroll-spy)
├── cranes.html             Liebherr 200 EC-H 10 Litronic listings (2013 + 2012), comparison, catalogue PDF
├── projects.html           Filterable 15-photo project gallery with lightbox
├── publications.html       News & publications ("Comments on the new 4S regulations")
├── contact.html            Quotation form (Netlify Forms + fallback), contact channels, office + warehouse maps
├── legal.html              Legal declaration
├── terms.html              Terms & Conditions (TOC + embedded PDF)
├── 404.html                Not-found page
├── netlify.toml            Netlify config: publish dir, legacy 301 redirects, security headers/CSP, asset caching
├── AGENTS.md               Instructions for AI coding agents (includes: never commit/push unless explicitly told)
├── assets/
│   ├── css/main.css        Design system + all styles (white background everywhere, section load-in, navbar dropdown)
│   ├── js/main.js          Nav dropdown, mobile nav, counters, service switcher, gallery filter + lightbox, FAQ, scroll-spy, form, section load-in
│   ├── fonts/              Self-hosted Archivo variable font (woff2, 88 KB) — the only typeface
│   ├── img/                Optimised photographs, logo-mark, favicons, og-image + logos/
│   └── docs/               Terms & Conditions PDF, Liebherr 200 EC-H catalogue PDF
├── docs/
│   ├── RESEARCH.md         Design research: premium principles, AI-slop tells avoided, must-haves checklist
│   └── CONTENT-INVENTORY.md  Crawl results, old→new content map, copy-edit log, asset map, items to confirm
├── tools/
│   ├── build_assets.py     Rebuilds optimised photos/favicons/OG card and copies the curated logo set
│   └── logo-sources/       Curated high-quality logo files (official sites, Wikipedia SVG, captured legacy logos)
├── robots.txt · sitemap.xml · .nojekyll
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
| **Legacy redirects (301)** | Old Google Sites URLs → new pages: `/home` → `/`, `/about-us` → `/about.html`, `/our-services` → `/services.html`, `/our-services/cranes-on-sale` → `/cranes.html`, `/past-projects` → `/projects.html`, `/publications` → `/publications.html`, `/contact-us` → `/contact.html`, `/legal-declaration` → `/legal.html`, `/TC` and `/tc` → `/terms.html`. |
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
5. **Kroll Cranes** — removed everywhere as an agency per instruction (stats, agencies, FAQ, footers, metadata). Historical project captions for the City of Dreams still mention Kroll cranes as the cranes supplied at the time; edit `index.html`, `services.html` and `projects.html` if those should go too.

---

## Editing guide

- **Colours, type, spacing** live in the `:root` token block at the top of `assets/css/main.css`. Keep `--paper` white: every page uses one white background; separate sections with spacing and 1px hairlines, not tinted bands.
- **Fonts:** Archivo only (`assets/fonts/archivo-normal.woff2`). Do not add another display serif.
- **Header, mobile menu, footer and CTA band** are repeated in every HTML file (no templating). When adding a page, copy the nav blocks and set `aria-current="page"` on the matching desktop and mobile links.
- **Section load-in:** `main.js` tags the content blocks of each `<section>` in `<main>` with `data-anim`; CSS eases them in over **1.2 s with no delay** as soon as they enter the viewport. The hero uses its own CSS animation and is skipped.
- **No sticky positioning:** the header, services sub-nav, services photo panel, Why-Proficiency image and legal sidebar all scroll normally. The home hero is `min-height: calc(100svh - header)` with a `.hero__scroll` down-arrow link to `#stats`; the stats strip has no top rule so no line sits at the fold. About's three commitments use `.process-grid--3`; the team block pairs the photo with an "On site" note column. Reduced motion, disabled JavaScript and an observer-independent scroll fallback all leave content visible — and sections that have not been scrolled to stay unrevealed no matter how long a visitor waits.
- **Navbar dropdown:** markup lives in `.nav-item[data-nav-item]` — `.nav-item__toggle` (`aria-expanded`, `aria-controls="services-menu"`) plus `.nav-menu`. Behaviour (hover intent, click, Escape, arrow keys, outside click) is in `main.js`.
- **Images:** add to `assets/img/`, resize photos to ≤ 1600 px wide and include `width`/`height` attributes. `tools/build_assets.py` shows the optimisation pipeline (Pillow; captured originals in `../pfitnet-research/images`).
- **Logos:** curated files live in `tools/logo-sources/` and are copied to `assets/img/logos/` by `tools/build_assets.py`. Client logos sit in the home `.logo-wall` (`.logo--wide`, `.logo--tall` classes adjust optical size); agency cards use `.agency-grid` + `.agency-card`.

---

## QA summary (December 2026, tested against a local Netlify simulator)

- **Layout:** no horizontal overflow at 1440 px, 820 px or 390 px across all 10 pages; one `h1` per page; no broken images, CSP violations or console errors.
- **Background:** computed background of every `<section>` and content panel on every page is white (transparent over white); only the footer is charcoal.
- **Fonts:** only Archivo is loaded; the nav dropdown, CTA statement, stat numerals and section numerals all render in Archivo.
- **Navbar:** Home link present on every page (desktop + mobile); Services dropdown verified for hover open/close, click toggle, outside click, ArrowDown/ArrowUp navigation, Escape with focus return; mobile menu includes Home first and six Services sub-links.
- **Section load-in:** below-the-fold sections stay hidden until scrolled into view, then fade/rise in over 1.2 s with zero delay (starts immediately); verified on stats, clients wall, agencies and CTA; disabled under `prefers-reduced-motion`; visible with JavaScript disabled; no global timer, so late scrollers still get the effect.
- **Hero & layout:** hero fills the first viewport at 1440×900, 1280×720 and 1920×1080; no element uses `position: sticky`; hero title reads "Professional Metal Scaffolding Sale & Rental and Crane Dealership"; scroll arrow scrolls to the stats strip; About's 3 commitments span three equal columns, agency/leader text fills its columns, and the team block pairs the photo with a filled note column.
- **Forms:** Netlify POST path verified (payload includes `form-name=quote`, all fields, honeypot empty; success panel, form reset, WhatsApp link). The mailto fallback still exists for non-Netlify hosts but is intentionally **not** exercised by the test suite.
- **Other interactions:** mobile menu (focus, Esc, navigate), stat count-up, service hover/focus switcher, gallery filters, lightbox (arrows, buttons, Esc), FAQ accordion, services scroll-spy, footer year.
- **Test totals (Netlify simulator):** 30/30 layout checks · 30/30 feature tests · 16/16 typography/spacing/hero/animation checks · 20/20 interaction tests.
- **Netlify config:** `netlify.toml` parsed successfully; redirects return 301 to the right targets; headers (CSP, security, cache) applied by the simulator.

---

## Credits and rights

- **Photography, client/manufacturer logos and the two PDF documents** originate from the current www.pfitnet.com and remain the property of Proficiency (HK) Limited or their respective owners. The Legal Declaration (clause D) notes that not all photographs are original to the company; confirm redistribution rights for any third-party image before publishing.
- **Logo sources (curated Dec 2026):** Leighton Asia (leightonasia.com), Build King (buildking.hk), Dragages Hong Kong (dragageshk.com), Hip Hing (hiphing.com.hk), SCAFOM-RUX (scafom-rux.com, recoloured navy for white backgrounds), Wolffkran (wolffkran.com) from official websites; Sun Hung Kai Properties from Wikipedia SVG; New World Construction, Paul Y. Engineering and Sunley from the captured legacy logos (no better source found).
- **Fonts:** Archivo via Google Fonts, SIL Open Font License 1.1.
- **Icons:** drawn for this project as inline SVG.
