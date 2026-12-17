# Proficiency (HK) Limited — website

A ground-up rebuild of **www.pfitnet.com** for Proficiency (HK) Limited — metal scaffolding, crane sales & rental, AI construction equipment and site consultation services in Hong Kong (established 2004).

- **Design direction:** Swiss-industrial editorial. White paper, warm greys, safety orange used sparingly; Archivo + Instrument Serif; hairline rules, sharp corners, real project photography.
- **Stack:** hand-written static HTML, one CSS file, one small vanilla-JS file. No build step, no framework, no external dependencies except lazy Google Maps embeds. Deploys anywhere — GitHub Pages, Cloudflare Pages, Netlify, S3 or classic web hosting.
- **Pages:** Home, About, Services, Cranes on Sale, Projects, Publications, Contact, Legal Declaration, Terms & Conditions, 404.
- **Preview:** https://jhong-xina.github.io/pfitnet-website/ (GitHub Pages, built from `main`).

---

## Repository layout

```
.
├── index.html              Home
├── about.html              About us — story, commitments, partners, leadership
├── services.html           5 services, process, FAQ (sticky sub-nav with scroll-spy)
├── cranes.html             Liebherr 200 EC-H 10 Litronic listings (2013 + 2012), comparison, catalogue PDF
├── projects.html           Filterable 15-photo project gallery with lightbox
├── publications.html       News & publications ("Comments on the new 4S regulations")
├── contact.html            Quotation form, contact channels, office + warehouse maps
├── legal.html              Legal declaration
├── terms.html              Terms & Conditions (TOC + embedded PDF)
├── 404.html                Not-found page
├── assets/
│   ├── css/main.css        Design system + all styles
│   ├── js/main.js          Nav, counters, service switcher, gallery filter + lightbox, FAQ, scroll-spy, form validation
│   ├── fonts/              Self-hosted Archivo (variable) + Instrument Serif (woff2)
│   ├── img/                Optimised photographs, logo-mark, favicons, og-image + logos/
│   └── docs/               Terms & Conditions PDF, Liebherr 200 EC-H catalogue PDF
├── docs/
│   ├── RESEARCH.md         Design research: premium principles, AI-slop tells avoided, must-haves checklist
│   └── CONTENT-INVENTORY.md  Crawl results, old→new content map, copy-edit log, asset map, items to confirm
├── tools/build_assets.py   Rebuilds optimised images/favicons/OG card from the captured originals
├── robots.txt · sitemap.xml · .nojekyll
```

---

## Preview locally

```bash
cd pfitnet-website
python3 -m http.server 8080
# open http://localhost:8080
```

Any static server works. Opening `index.html` directly from disk also works except the map iframes and PDF embedding, which browsers restrict on `file://`.

---

## Deploy

### GitHub Pages (current setup)

The site is a project page at `https://<user>.github.io/pfitnet-website/`. All links and asset paths are relative, so it works from a sub-path without changes.

```bash
git push -u origin main
gh api -X POST repos/<owner>/pfitnet-website/pages -f 'source[branch]=main' -f 'source[path]=/'
```

For a custom domain (e.g. `www.pfitnet.com`), add a `CNAME` file containing the domain and configure DNS in GitHub Pages settings.

### Any other static host

Upload the repository contents as-is (no build command, no output directory).

---

## Things to update before going live

1. **Content items marked for confirmation** — see [`docs/CONTENT-INVENTORY.md` §5](docs/CONTENT-INVENTORY.md). The most important is the **full text of "Comments on the new 4S regulations"**; the live publications page is truncated at source, so the new page shows a summary plus a "full commentary on request" note.
2. **Production URLs.** `og:image`, `og:url`, JSON-LD, `sitemap.xml` and `robots.txt` assume `https://www.pfitnet.com/`. If the site is first published on the GitHub Pages URL, either leave them until DNS switches or replace `https://www.pfitnet.com/` with the preview URL.
3. **Contact form backend (optional).** The form currently validates in the browser and, on submit, opens a pre-filled email to `rk123@pfitnet.com` (cc `harry@pfitnet.com`) and offers a WhatsApp version — no server required. To collect submissions without relying on the visitor's email app, point the `<form>` at a form service (e.g. Formspree, Basin, Netlify Forms) and remove the `mailto:` block in `assets/js/main.js` (search for `/* ---------- Contact form ---------- */`). Keep the `id`/`name` attributes.
4. **Crane stock.** Update the two listings in `cranes.html` (and the FAQ answer about in-stock Liebherr units in `services.html`) when units are sold.

---

## Editing guide

- **Colours, type, spacing** live in the `:root` token block at the top of `assets/css/main.css`.
- **Header, footer and CTA band** are repeated in every HTML file (no templating). Keep navigation labels and `aria-current="page"` in sync when adding a page; the mobile menu duplicates the desktop links plus `01–06` numerals.
- **Images:** add to `assets/img/`, resize to ≤ 1600 px wide for photos, and include `width`/`height` attributes to prevent layout shift. `tools/build_assets.py` shows the exact optimisation pipeline (Pillow required, originals expected in `../pfitnet-research/images`).
- **Icons** are inline SVG with `stroke="currentColor"`, 1.6–1.8 px stroke, `aria-hidden="true"`; no icon font or emoji.
- **Motion:** all non-essential animation is disabled under `prefers-reduced-motion: reduce`; `.reveal` is applied only to a few figures and has a 3-second failsafe.

---

## QA summary (December 2026)

- **Layout:** no horizontal overflow at 1440 px, 820 px or 390 px across all 10 pages; one `h1` per page; no broken images or console errors.
- **Links:** all internal links, anchors and assets resolve; every input has a label; every image has `alt` text.
- **Interactions tested in headless Chrome:** mobile menu (open, focus, Esc, navigate), stat count-up, service hover/focus switcher, gallery filters, lightbox (open, arrows, buttons, Esc, scroll lock), FAQ accordion, services scroll-spy, contact form (prefill from query string, inline validation on blur/submit, valid submission producing mailto + WhatsApp links and status panel).
- **Research:** the design rationale, the 21 AI-design tells avoided and the must-have checklist are documented in [`docs/RESEARCH.md`](docs/RESEARCH.md).

---

## Credits and rights

- Photography, client/manufacturer logos and the two PDF documents originate from the current www.pfitnet.com and remain the property of Proficiency (HK) Limited or their respective owners. The website's Legal Declaration (clause D) notes that not all photographs are original to the company; confirm redistribution rights for any third-party image before publishing.
- Fonts: Archivo and Instrument Serif via Google Fonts, SIL Open Font License 1.1.
- Icons: drawn for this project as inline SVG.
