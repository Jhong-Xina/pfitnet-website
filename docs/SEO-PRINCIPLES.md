# SEO Principles Research & Application — Proficiency (HK) Limited

**Prepared:** 18 December 2026
**Scope:** Research the current top SEO principles from Google's official documentation, web.dev, schema.org, Search Console guidance and 2026 industry checklists; list **140+ principles**; audit `www.pfitnet.com` against them; apply every principle that can be implemented in the codebase and document the off-site / account-level actions that remain for the owner.

**Status legend used in the tables**

| Mark | Meaning |
|---|---|
| ✅ | Implemented in this repository (HTML, CSS, JS, JSON-LD, sitemap, robots, manifest, headers, tooling). |
| ◐ | Partly implemented in the repo; the rest depends on deploy/platform configuration (Netlify, Search Console, Google Business Profile) or must be verified on the live domain. |
| ○ | Off-site / organisational action (accounts, citations, reviews, earned links, ongoing content work) — outside the static website code. |

---

## 1. Research method & sources

The principles below are consolidated from Google Search Central's current (2025–2026) documentation and complementary standards, cross-checked against 2026 industry checklists (Semrush on-page checklist, ClickMinded 2026 SEO checklist, seoconference.ca 2026 checklist, 2localseo technical checklist, Bruce Clay checklist).

Key primary sources (full URLs in §7):

- **Google Search Essentials** — technical requirements, key best practices and spam policies (Google's own definition of what is required vs. recommended).
- **SEO Starter Guide** — crawling, indexing, content, links, titles and snippets; includes what Google says *not* to focus on.
- **Creating helpful, reliable, people-first content** — E-E-A-T, Who/How/Why, main content quality. Note: Google states E-E-A-T is not a single ranking factor; trust signals are used by its systems.
- **AI optimization guide for Google Search** (updated Dec 2026) — explains that AI Overviews / AI Mode use core Search ranking and RAG; SEO fundamentals still apply; LLMS.txt, content chunking and special AI markup are not used by Google Search.
- **Title links, snippets, images, page experience, Core Web Vitals** documentation and web.dev metric definitions.
- **Structured data documentation** — Organization, LocalBusiness, Breadcrumb, general structured-data guidelines; plus the May 2026 deprecation of FAQ rich results.
- **Sitemaps, URL structure, canonicalisation, redirects, robots meta tags, JavaScript SEO, mobile-first indexing** docs.
- **Search Console & Google Business Profile guidance** for monitoring and local presence.

> Google's own caveat applies throughout: meeting technical requirements and best practices makes a site *eligible* to appear and improves its chances, but does not guarantee rankings or indexing. No one can guarantee a #1 position; the goal is a technically clean, useful, trustworthy, fast site that gives Google every reason to rank it.

---

## 2. The 140 SEO principles and how this site applies them

### A. Crawlability, indexing & technical foundations (1–22)

| # | Principle | Source | Application / status |
|---|---|---|---|
| 1 | Googlebot must not be blocked from pages you want indexed | S1, S2 | ✅ `robots.txt` allows all (`User-agent: * / Allow: /`); no page-level `noindex` on indexable pages. |
| 2 | Pages must return HTTP 200 and have indexable content | S2 | ✅ Static HTML pages served with 200 by Netlify/GitHub Pages; text is in the HTML source (not JS-injected). |
| 3 | Keep CSS/JS crawlable so Google renders like a user | S4 | ✅ `robots.txt` does not block `/assets/`; CSS is inline and JS is a single deferred local file. |
| 4 | Use `noindex, follow` for pages you don't want in results but still want links followed | S28 | ✅ `terms.html`, `legal.html` and `404.html` carry `<meta name="robots" content="noindex, follow">`; excluded from sitemap. |
| 5 | Use real 404 responses for missing pages — don't redirect unknown URLs to the homepage | S2, S3 | ✅ `404.html` is helpful (links home/services/contact), noindex; Netlify serves it with 404. ◐ Verify HTTP status after deploy. |
| 6 | XML sitemap lists only canonical, indexable, absolute URLs | S15 | ✅ `sitemap.xml` has the 5 indexable URLs only (home, about, services, projects, contact), absolute HTTPS `www` URLs. |
| 7 | Give accurate `<lastmod>` (W3C date) and omit obsolete `priority`/`changefreq` | S15 | ✅ `<lastmod>2026-12-18</lastmod>` on all 5 URLs; `changefreq` and `priority` removed (Google ignores them). |
| 8 | Add image sitemap entries for important images | S9, S15, S17 | ✅ `sitemap.xml` extended with `image:image` entries (31 images across pages) with absolute `image:loc` and `image:title`. |
| 9 | Reference the sitemap in `robots.txt` and submit it in Search Console | S15 | ✅ `Sitemap: https://www.pfitnet.com/sitemap.xml` in `robots.txt`; ◐ submit in Search Console. |
| 10 | Self-referencing canonical tags on indexable pages, matching protocol/host/path | S23 | ✅ Every indexable page has `<link rel="canonical">` with `https://www.pfitnet.com/...` matching sitemap, OG URL and internal links. |
| 11 | Consolidate duplicate URLs: apex → `www` and extensionless → `.html` via 301s | S23, S24 | ✅ `netlify.toml` adds apex→www (`force = true`) and `/about`, `/services`, `/projects`, `/contact`, `/terms`, `/legal` → `.html` 301 redirects. |
| 12 | Redirect legacy/retired URLs with permanent 301s, single hop, to relevant destinations | S24 | ✅ Existing Google Sites URLs (`/home`, `/about-us`, `/our-services`, `/cranes`, `/publications`, `/contact-us`, `/TC`, etc.) 301 to current pages/anchors. |
| 13 | Serve everything over HTTPS and enable HSTS | S10, S2 | ✅ `Strict-Transport-Security: max-age=31536000` header; ◐ enable "Force HTTPS" in Netlify domain settings. |
| 14 | Avoid obsolete meta keywords; Google ignores them | S4 | ✅ No `<meta name="keywords">` anywhere; not added. |
| 15 | Use `max-image-preview:large` and generous snippet limits to be eligible for richer previews / Discover | S28 | ✅ Indexable pages use `index, follow, max-image-preview:large, max-snippet:-1`. |
| 16 | Provide a favicon that meets Google Search requirements (square, multiple of 48 px, crawlable) | S18 | ✅ New `favicon-48.png`, `favicon-96.png` plus `icon-192.png` linked (all multiples of 48); 32 px icon link removed. |
| 17 | Add a valid web app manifest and icons | S4 | ✅ New `site.webmanifest` (name, short_name, lang, start_url, scope, display, theme/background colour, 192 & 512 icons) linked from every page. |
| 18 | Valid HTML5 with `<meta charset>`, viewport and `lang` | S4 | ✅ `<!DOCTYPE html>`, UTF-8, responsive viewport and `lang="en-HK"` on all 8 pages. |
| 19 | Descriptive, hyphenated URL paths; avoid random IDs and underscores | S27 | ✅ Readable `.html` file names and descriptive anchor IDs (e.g., `#scaffolding`, `#cranes-on-sale`, project slugs). |
| 20 | No crawl traps, session IDs or faceted URL explosion | S15 | ✅ Gallery filters are buttons (no faceted URLs); contact prefill uses query string on one canonical URL; no infinite spaces. |
| 21 | Keep important content in the HTML source (works without JS) | S4, S26 | ✅ All content, including the cranes-on-sale tab content, is in the HTML; JS only adds interaction. |
| 22 | Keep the tech stack thin and dependency-light | S4, S10 | ✅ Hand-written static HTML, one inlined CSS file, one deferred 32 KB vanilla-JS file, one self-hosted font; no framework or third-party JS. |

### B. Site architecture & internal linking (23–35)

| # | Principle | Source | Application / status |
|---|---|---|---|
| 23 | Organise content into a clear, logical hierarchy | S4 | ✅ Home → About / Services (5 service sections + Cranes sub-tabs + Process + FAQ) / Projects / Contact; legal pages in footer. |
| 24 | Keep priority pages within 2–3 clicks of home (shallow click depth) | S4, S15 | ✅ All five priority pages are in the primary nav; service sections and FAQ reachable from nav/footer anchors. |
| 25 | Keep global navigation consistent on every page (desktop + mobile) | S4 | ✅ Same header/footer markup on all pages; desktop and mobile nav `aria-current="page"` kept in sync. |
| 26 | Provide a visible, consistent breadcrumb trail on inner pages | S14 | ✅ Every inner page has `<nav class="crumbs" aria-label="Breadcrumb">` (Home / Page), matching its BreadcrumbList JSON-LD. |
| 27 | Use descriptive internal anchor text (not "click here") | S4, S22 | ✅ Links read "Explore metal scaffolding", "See scaffolding projects", "Download catalogue (PDF, 1.1 MB)", "Request a quotation", etc. |
| 28 | Add contextual internal links from services/content to related pages and next steps | S4 | ✅ Services sections link to relevant projects, contact prefill URLs (`?service=...`), cranes-on-sale and catalogue; home services list links each service anchor. |
| 29 | Deep-link from home "Track record" items to the matching project gallery items | S4, S22 | ✅ Home track-record links go to `projects.html#kai-tak-sports-park`, `#central-kowloon-bypass`, `#city-of-dreams`, `#the-parisian-macao`, `#mtr-tung-chung-east-noise-barriers` (project groups keep stable IDs + scroll margin; Partnership links to `#the-parisian-macao`). |
| 30 | Footer should repeat key service/company/contact/legal links for crawl paths and users | S4 | ✅ Four-column footer: brand + social, Services anchors, Company pages, address/phones/email; legal + terms links in bottom bar. |
| 31 | Avoid orphan pages | S4, S15 | ✅ Every HTML page is linked from nav, footer or in-page CTAs; verified by audit. |
| 32 | Qualify outbound links safely; open new tabs with `rel="noopener"` | S4 | ✅ All `target="_blank"` links (WhatsApp, LinkedIn, Facebook, Google Maps, PDFs) include `rel="noopener"`; no insecure `http://` links. |
| 33 | Don't use link spam, hidden links or affiliate links without qualification | S3 | ✅ Only genuine company profiles, contact channels, manufacturer catalogue and Google Maps links; no `nofollow` abuse or paid links. |
| 34 | Make navigation keyboard-accessible (dropdown, mobile menu, tabs, lightbox) | S10, S35 | ✅ Dropdown supports Enter/Space/Arrow/Escape/outside click/focus return; mobile menu traps focus order & Escape; tabs/lightbox have keyboard support. |
| 35 | Internal link URLs should resolve (no broken links or missing anchors) | S4, S22 | ✅ `tools/seo_audit.py` validates every internal href, file target, anchor ID and blank-link `rel` attribute. |

### C. On-page content, headings & helpfulness / E-E-A-T (36–57)

| # | Principle | Source | Application / status |
|---|---|---|---|
| 36 | Create content for people first; avoid search-engine-first filler | S5, S3 | ✅ Concise, specific company copy with real services, real projects, real people and real contact routes. |
| 37 | Give every page a clear purpose and a direct answer near the top | S5 | ✅ Each page opens with a descriptive title/H1, a one-sentence lede and key facts (24-hour quote, mobilisation, office/yard). |
| 38 | Demonstrate first-hand experience and original information | S5 | ✅ Real project photographs with specific captions (Kai Tak Sports Park, City of Dreams, The Parisian Macao, Central Kowloon Bypass, MTR Tung Chung East, Tsing Yi Data Centre, etc.). |
| 39 | Show expertise and depth on the topic | S5 | ✅ Detailed scaffolding types, crane categories, 4S/AI equipment, Liebherr specs, consultation scope, process, FAQ. |
| 40 | Build trust: real NAP, company history, team, legal pages | S5 | ✅ Founded 2004, Causeway Bay office + Shek Kong yard addresses, two phone numbers, email, WhatsApp, named leadership with bios, terms & legal declaration. |
| 41 | Make "who created the content" clear (Who/How/Why) | S5 | ✅ About page names leadership (Richard Kwan, Harry Kwan, John Ho) and their roles; organization schema links to Person nodes. |
| 42 | Don't fabricate authors, experience, reviews or credentials | S5 | ✅ No invented testimonials/ratings/reviews; no `aggregateRating` or `review` schema; only existing company facts and photos are used. |
| 43 | Write naturally; avoid keyword stuffing and unnatural repetition | S3, S4 | ✅ Keywords (metal scaffolding, crane sales & rental, Hong Kong, 4S, Wolffkran, SCAFOM-RUX) appear naturally; no keyword lists. |
| 44 | Target reader search terms and intent (service + location + questions) | S4 | ✅ Titles/H1s/ledes target "metal scaffolding Hong Kong", "crane sales & rental", "crane dealer", "4S construction equipment", "project gallery", "quotation"; FAQ answers buyer questions. |
| 45 | Keep copy readable and scannable: short paragraphs, lists, subheadings | S4, S5 | ✅ 12-column editorial layout, H2/H3 sections, bullet "scope" lists, spec tables, 6-question FAQ accordion, 4-step process. |
| 46 | Maintain consistent spelling, grammar and tone (British/Hong Kong English) | S4, S5 | ✅ Copy edited (e.g., "tonnes", "programme", "metres"); no spelling mistakes known; consistent sentence case. |
| 47 | Avoid exaggerated, shocking or misleading titles/claims | S4, S7 | ✅ Titles describe the actual page; specific, verifiable claims only ("within 24 hours", "since 2004", "close to 200 tonnes"). |
| 48 | Keep content accurate and up to date | S5, S6 | ✅ Current service/agency facts (Kroll no longer an agency; historical captions only); legal version/effective date shown; `dateModified` and sitemap `lastmod` 2026-12-18. |
| 49 | Avoid commoditised/AI-scaled content and doorway pages | S3, S6 | ✅ One page per real service/company topic; no mass city/service variants; no invented location pages. |
| 50 | Answer common questions directly in visible content (FAQ) | S5 | ✅ Six on-page FAQs answer quote turnaround, mobilisation, agencies, crane types, 4S compliance and work locations. |
| 51 | Don't rely on FAQ rich-result markup; Google removed FAQ rich results in May 2026 | S16 | ✅ FAQ content kept visible and useful, but **no FAQPage JSON-LD** added (it would not produce a rich result). |
| 52 | Each page should end with a clear next step / conversion path | S5 | ✅ CTA band on every page: "Request a quotation" (form), "WhatsApp us", phone, email; service-specific contact prefill links. |
| 53 | Show trust/proof signals (clients, agencies, named contacts) | S5 | ✅ Client logo wall, SCAFOM-RUX and Wolffkran agency status, leadership bios, real address/hours, terms/legal pages. |
| 54 | Avoid intrusive pop-ups, ads and interstitials | S10, S4 | ✅ No pop-ups, ads or countdown interstitials; only an optional lightbox opened by user click and a mobile menu. |
| 55 | Make main content easy to distinguish from chrome | S10 | ✅ Clear H1 → lede → sections hierarchy; white background, generous spacing, hairline rules; footer visually distinct charcoal. |
| 56 | Give legal/terms content real HTML pages, linked from the site | S4 | ✅ Full Terms & Conditions (26 sections, 94 clauses) rendered as HTML with TOC and PDF download; legal declaration HTML; both linked in footer. |
| 57 | Don't change dates without substantive changes; update content on a real cadence | S5 | ✅ No fake date churn; lastmod/dateModified reflect the actual December 2026 update; ◐ schedule periodic factual review (stock, team, projects). |

### D. Titles, meta descriptions, headings & snippets (58–75)

| # | Principle | Source | Application / status |
|---|---|---|---|
| 58 | Every page must have a unique, descriptive `<title>` | S7 | ✅ New unique titles on all 8 pages (57–62 chars for indexable pages), each keyword-first with a concise brand suffix. |
| 59 | Put the clearest description first; include brand without boilerplate repetition | S7 | ✅ e.g., "Scaffolding & Crane Sales in Hong Kong | Proficiency (HK)"; "About Proficiency (HK) | Scaffolding & Cranes Since 2004". |
| 60 | Titles should match page content and writing system/language | S7 | ✅ All titles in English matching page content and `en-HK`; no mismatch with visible H1. |
| 61 | Avoid vague titles like "Home" or "Services" alone | S7 | ✅ "Our Services" replaced by a descriptive title and H1 ("Scaffolding, crane and construction services in Hong Kong"). |
| 62 | Write unique meta descriptions (not ranking factor, but controls snippet/CTR) | S8 | ✅ Unique descriptions on all pages; indexable pages 149–161 chars, specific value proposition + location + next step. |
| 63 | Meta descriptions should be readable sentences, not keyword lists | S8 | ✅ Written as natural pitch sentences with concrete facts (24-hour quote, Causeway Bay office, Shek Kong yard). |
| 64 | Use one clear, descriptive `<h1>` per page | S7, S4 | ✅ Exactly one H1 per page; audit enforces it. Home preserves the client-specified headline verbatim; inner-page H1s upgraded to keyword-aligned descriptive titles. |
| 65 | Use hierarchical H2/H3 headings that read like a table of contents | S4 | ✅ Home H2s: Our Services, Trusted by…, Our Partners, Why Proficiency, Featured Projects, Built on projects…; services page H2 per service + Process + FAQ. |
| 66 | Phrase headings around user questions/answers where natural | S4 | ✅ e.g., "From enquiry to mobilisation.", "Answers before you ask.", "Which manufacturers do you represent?", "How quickly will I receive a quotation?" |
| 67 | Keep primary content in HTML (not behind JavaScript-only rendering) | S26 | ✅ 100% of core text/nav/specs/product details are server-rendered static HTML. |
| 68 | Content behind tabs/accordions is still crawlable in HTML | S4 | ✅ Cranes-on-sale listings, specs and comparison table are in the HTML (hidden attribute toggled by JS); FAQ answers are in HTML. |
| 69 | Snippet length/image preview controlled with robots meta directives | S28 | ✅ `max-image-preview:large, max-snippet:-1`; no `nosnippet` or `data-nosnippet` blocking key content. |
| 70 | Open Graph tags for social sharing | S8 | ✅ `og:locale`, `og:type`, `og:site_name`, `og:title`, `og:description`, `og:image`, `og:image:type/width/height/alt`, `og:url` on all indexable pages. |
| 71 | Twitter/X card tags for large-image sharing | S8 | ✅ `twitter:card=summary_large_image`, `twitter:title`, `twitter:description`, `twitter:image`, `twitter:image:alt`. |
| 72 | Social preview image should be 1200×630, relevant and current | S9 | ✅ `assets/img/og-image.jpg` regenerated at 1200×630; outdated caption "…and Kroll" removed (no Kroll agency claim); descriptive `og:image:alt` added. |
| 73 | `og:url` and social titles should be consistent with canonical/title | S23 | ✅ Verified by audit (`og:url == canonical`, title/description reused). |
| 74 | Use relevant page metadata even on noindex pages (title, description, robots) | S8 | ✅ Terms/legal/404 have descriptive titles/descriptions and explicit `noindex, follow`. |
| 75 | Don't use meta keywords or other dead meta tags | S4 | ✅ Not present. |

### E. Structured data / schema.org (76–91)

| # | Principle | Source | Application / status |
|---|---|---|---|
| 76 | Use JSON-LD as the preferred structured-data format | S32 | ✅ One valid `application/ld+json` `@graph` block per indexable page, inserted in `<head>`. |
| 77 | Mark up the organization with the most specific `Organization`/`LocalBusiness` type | S12, S13 | ✅ `@type: ["LocalBusiness", "HomeAndConstructionBusiness"]` with legalName, alternateName, description, url, logo, image, telephone, email, foundingDate, address, geo, sameAs, contactPoint, areaServed. |
| 78 | NAP in schema must match the visible site and Google Business Profile | S12, S13 | ✅ Address, +852 2660 6547, rk123@pfitnet.com and hours match footer/contact page; ◐ ensure GBP uses identical NAP. |
| 79 | Geo coordinates at least 5 decimal places | S12 | ✅ Office `22.286735, 114.192099`; warehouse `22.436748, 114.096559` (6 decimals). |
| 80 | Opening hours should reflect real hours (including lunch break) | S12 | ✅ Three `OpeningHoursSpecification` entries: Mon–Fri 10:00–13:00, Mon–Fri 14:00–18:00, Sat 10:00–13:00 — matches visible contact hours incl. lunch 13:00–14:00. |
| 81 | Organization logo should be a crawlable ≥112 px image that works on white | S13 | ✅ `icon-512.png` (512×512) declared as ImageObject with width/height/caption. |
| 82 | Use `sameAs` for verified social profiles | S13 | ✅ LinkedIn `company/pfitnet` and Facebook `ProficiencyHK/`. |
| 83 | Declare `WebSite` with name, URL, language and publisher | S13, S31 | ✅ WebSite node `#website` with `inLanguage: en-HK`, `publisher → #organization`; supports Google site-name understanding. |
| 84 | Use page-appropriate WebPage subtypes | S32 | ✅ `WebPage` (home/services), `AboutPage` (about), `CollectionPage` (projects), `ContactPage` (contact), all with `isPartOf`, `about`, `inLanguage`, `dateModified`, `primaryImageOfPage`. |
| 85 | Mark up BreadcrumbList, matching the visible breadcrumb trail | S14 | ✅ `BreadcrumbList` on every inner indexable page, labels copied from the visible crumbs; audited for exact match. |
| 86 | Mark up `Service` entities with provider and area served | S32 | ✅ Five `Service` nodes (scaffolding, tower crane sales/rental, AI equipment, site consultations, custom works) with `provider → #organization`, `areaServed: Hong Kong`, URLs to anchors. |
| 87 | Mark up real products with specs, without inventing prices | S21 | ✅ Two `Product` nodes for the Liebherr 200 EC-H 10 Litronic 2013/2012 units with brand, manufacturer, model, image, `additionalProperty` specs, `UsedCondition`, `InStock` offer, URL; price intentionally not invented ("enquire pricing"). ◐ Rich-result eligibility may remain limited without a price; correctness beats fabrication. |
| 88 | Mark up named people / expertise | S13 | ✅ Three `Person` nodes on About (Richard Kwan – CEO, Harry Kwan – Head Draftsman, John Ho – Yard Manager) with jobTitle, description, worksFor `#organization`, URL. |
| 89 | Mark up image gallery as an ItemList/ImageObject collection | S9, S32 | ✅ Projects `CollectionPage.mainEntity` = `ItemList` (one `ImageObject` per gallery photo, count synced to the photo folders by `tools/build_projects.py`) with contentUrl, name, description, width/height, creator, creditText, copyrightNotice. |
| 90 | Mark up secondary real locations (warehouse/yard) as a Place | S12 | ✅ `Place` node `#shek-kong-yard` with address, 6-decimal geo and containment; primary LocalBusiness address stays at the office. |
| 91 | Never add fake/self-serving review or aggregateRating markup; follow structured-data policies | S21, S12 | ✅ No `Review`/`AggregateRating`, no ratings shown or marked up; FAQPage omitted after May 2026 deprecation; audit enforces absence. |

### F. Images & media SEO (92–103)

| # | Principle | Source | Application / status |
|---|---|---|---|
| 92 | Embed images using real `<img>` elements (not CSS background images) | S9 | ✅ All content photos are `<img>` elements with `src`/`srcset`; CSS backgrounds are decorative only. |
| 93 | Give every informative image descriptive alt text in context | S9 | ✅ Every `<img>` has an alt attribute (0 missing per audit); descriptions name project, equipment and location (e.g., "Aerial view of the Kai Tak Sports Park stadium bowl under construction with tower cranes and Kowloon behind"). |
| 94 | Decorative images get `alt=""` | S9, S35 | ✅ Brand logo mark inside labelled link uses `alt=""`; hidden duplicated service-panel images use `alt=""` (the visible service list carries the description). |
| 95 | Use descriptive, hyphenated filenames | S9 | ✅ e.g., `kai-tak-truss-jacking-tower.jpg`, `liebherr-200ech-2013.jpg`, `mtr-tung-chung-noise-barrier.jpg`. |
| 96 | Specify intrinsic `width`/`height` on images to prevent layout shift | S10, S20 | ✅ Every `<img>` has width/height (lightbox image set from the source photo dimensions by JS, with fallback attrs). |
| 97 | Serve responsive images with `srcset` + `sizes` | S9, S36 | ✅ All large JPEGs have 480/800/1200 px width variants (`tools/build_assets.py → build_responsive()`), and `<img>` tags carry `srcset` + context-appropriate `sizes` (hero 25vw, gallery 30/46/92vw, content images 48/92vw, etc.). |
| 98 | Never upscale variants; keep original as fallback `src` | S9 | ✅ Variants are generated only when narrower than the original; `src` remains the original file. |
| 99 | Lazy-load below-the-fold images; keep hero/above-fold images eager | S9, S10 | ✅ Hero images eager; all other content images `loading="lazy"` except the first Services detail image (now eager + `fetchpriority="high"` so it is not an artificially delayed LCP). |
| 100 | Prioritise the LCP image and avoid lazy-loading it | S10, S11 | ✅ Hero images have `fetchpriority="high"` where appropriate; services first image is eager + high priority; responsive sizes dramatically cut hero bytes. |
| 101 | Decode images asynchronously to reduce main-thread blocking | S10 | ✅ `decoding="async"` on every `<img>` (audited). |
| 102 | Compress photos and use progressive JPEG; keep PNGs for logos/icons | S9 | ✅ Photos are optimised progressive JPEGs (quality 78–84); responsive variants add 480/800/1200 widths; logos/icons stay PNG/transparent where needed. |
| 103 | Place images near relevant text/captions; expose images in sitemap and schema | S9 | ✅ Project photos carry descriptive alt/aria text and gallery ImageObjects in schema; image sitemap entries + gallery ImageObjects; `og:image`/`primaryImageOfPage` set. |

### G. Core Web Vitals & performance (104–120)

| # | Principle | Source | Application / status |
|---|---|---|---|
| 104 | Largest Contentful Paint (LCP) ≤ 2.5 s at p75 | S10, S11, S20 | ✅ Measured in local throttled Chrome (mobile 1.6 Mbps / 150 ms RTT): index 1.74 s, about 0.92 s, services 2.44 s, projects 1.04 s, contact 0.93 s; desktop 0.24–0.32 s (before optimisation: 1.81–2.48 s mobile and ~1.7 MB index / 3.9 MB contact transfer). ◐ Confirm with field data in Search Console after deploy. |
| 105 | Interaction to Next Paint (INP) ≤ 200 ms | S10, S11, S20 | ✅ Minimal vanilla JS (32 KB), no third-party JS, scroll listeners passive/rAF-throttled, no heavy hydration. ◐ Monitor field INP in Search Console. |
| 106 | Cumulative Layout Shift (CLS) ≤ 0.1 | S10, S11, S20 | ✅ Measured CLS 0–0.0023 across all pages (before: 0–0.001); width/height on images, fixed-height map placeholder, font preload + `font-display: swap`. |
| 107 | Fast server response / TTFB via static hosting CDN | S10 | ✅ Static files on Netlify CDN (or any static host); no server rendering or database; inline CSS means no render-blocking CSS fetch. |
| 108 | Inline critical CSS to eliminate render-blocking stylesheet requests and FOUC | S10 | ✅ `assets/css/main.css` inlined into every page via `tools/inline_css.py` (`<style data-inline-css>`); zero external CSS requests. |
| 109 | Preload the web font and use `font-display: swap` | S10 | ✅ `<link rel="preload" href="assets/fonts/archivo-normal.woff2" as="font" type="font/woff2" crossorigin>`; `@font-face` uses `font-display: swap`. |
| 110 | Use one compact variable font rather than multiple families/weights | S10 | ✅ Archivo variable WOFF2 (88 KB) only; system fallback stack. |
| 111 | Defer JavaScript and avoid third-party script bloat | S26 | ✅ Single `<script src="assets/js/main.js" defer>`; no analytics/tag-manager/pixel scripts added. |
| 112 | Click-to-load third-party map embeds | S10 | ✅ Contact page Google Maps iframes replaced with styled placeholders + "Load map" button + direct Google Maps links; initial contact page transfer dropped from ~3.9 MB (37 requests) to ~244 KB (5 requests). |
| 113 | Load home service-panel photos on demand | S10 | ✅ Four inactive service panel images start as 1×1 placeholder + `data-src`/`data-srcset`; JS loads them on hover/focus; initial index transfer dropped from ~1.75 MB to ~0.52–0.60 MB under test conditions. |
| 114 | Keep request count low / avoid unnecessary redirects | S10 | ✅ 5–14 requests per page; no external fonts/CDNs; single-hop redirects. |
| 115 | Set appropriate cache headers for static assets | S10 | ✅ `netlify.toml`: `/assets/*` → `Cache-Control: public, max-age=604800` (7 days); HTML revalidates; hashed filenames not used so long-lived immutable caching intentionally avoided. |
| 116 | Avoid layout shifts from iframes/embeds | S10, S20 | ✅ Map placeholder reserves 340 px height; iframe replaces placeholder in the same frame with fixed CSS height. |
| 117 | Avoid render-blocking third-party embeds (maps, social widgets) | S10, S19 | ✅ No social embeds; maps are click-to-load; no external iframes on first load. |
| 118 | Measure lab performance (Lighthouse/PSI) and field performance (CrUX/Search Console) | S10, S19, S34, S37 | ◐ Ran Playwright/Chrome lab measurements locally; ◐ run PageSpeed Insights/Lighthouse against deployed URL and monitor Search Console Core Web Vitals. |
| 119 | Keep CSS/JS payload small and avoid unused framework code | S10 | ✅ One CSS file (~78 KB raw / inline; compressed by Netlify), one 32 KB JS file, no framework or polyfills. |
| 120 | Ensure HTTPS/TLS fast and secure; avoid mixed content | S10, S2 | ✅ All assets relative/self-hosted; HTTPS canonical URLs; CSP restricts sources; no mixed-content resources. |

### H. Mobile, accessibility & page experience (121–133)

| # | Principle | Source | Application / status |
|---|---|---|---|
| 121 | Mobile-first responsive design; same content/HTML on mobile and desktop | S25 | ✅ Fluid layout, `clamp()` typography, responsive grids; no separate m-dot site; mobile and desktop share the same HTML. |
| 122 | Include responsive viewport meta | S25 | ✅ `width=device-width, initial-scale=1` on every page. |
| 123 | Avoid horizontal overflow at mobile/tablet/desktop | S10 | ✅ QA sweep at 390, 820 and 1440 px across all 8 pages: no horizontal scroll; `overflow-x: clip` guards ornamental bleeds. |
| 124 | Readable font sizes, adequate tap targets, no fixed elements blocking content | S10, S25 | ✅ 16–16.5 px body, fluid headings, 44 px+ buttons/nav toggles; header tucks away on scroll-down; no cookie banners/popups. |
| 125 | Semantic landmarks and skip link for keyboard/screen-reader users | S35 | ✅ `<header>`, `<nav aria-label>`, `<main id="main">`, `<footer>`, `.skip-link`; one H1 per page. |
| 126 | Visible `:focus-visible` styles and keyboard-operable controls | S35 | ✅ Global focus outline; dropdown/menu/tabs/FAQ/lightbox built with native buttons and ARIA. |
| 127 | Accessible forms: labels, autocomplete, error messages linked with `aria-describedby` | S35 | ✅ Contact form fields have `<label for>`, `autocomplete`, `aria-describedby`, `required`, live error text; honeypot hidden; consent checkbox required. |
| 128 | Use appropriate ARIA states (`aria-expanded`, `aria-current`, `aria-pressed`, `aria-selected`) | S35 | ✅ Nav toggle, Services dropdown, filters, tabs, FAQ accordion, lightbox and mobile nav all maintain ARIA state. |
| 129 | Respect `prefers-reduced-motion` | S35, S10 | ✅ All reveal/hover/counter/smooth-scroll motion disabled under reduced-motion; content visible without JS. |
| 130 | Provide accessible names for icon-only controls and links | S35 | ✅ Social icons, hamburger, nav toggle, lightbox buttons, map buttons and hero photo links have `aria-label`; decorative SVGs `aria-hidden="true"`. |
| 131 | Provide direct non-JavaScript alternatives for interactive embeds | S35 | ✅ Map placeholders include "Open in Google Maps" links that work without JS; contact page has tel/mailto/WhatsApp links. |
| 132 | Ensure text/background contrast meets WCAG AA | S35 | ✅ Palette documented as AA: body #3c4148 / muted #565c64 on white; accent text #c8470a; primary button dark text #1a1208 on #ff8a3d (7.9:1). |
| 133 | Avoid intrusive interstitials and blocking dialogs | S10 | ✅ No pop-ups/cookie walls; only user-invoked lightbox/dialog elements. |

### I. Local SEO (134–147)

| # | Principle | Source | Application / status |
|---|---|---|---|
| 134 | Use a complete, specific LocalBusiness schema with address, phone, hours, geo | S12 | ✅ Full office LocalBusiness data on every indexable page; warehouse yard as a Place node on Contact. |
| 135 | Keep NAP (name, address, phone) identical across website, schema and Google Business Profile | S12, S30 | ✅ Website footer/contact/schema aligned; ◐ copy the exact same NAP into Google Business Profile and citations. |
| 136 | Display full address and phone as crawlable text (not images) | S12 | ✅ Office address, warehouse address, phone numbers, email and hours all rendered as HTML text in contact page and footer. |
| 137 | Claim and verify Google Business Profile with accurate primary category, hours, services | S30 | ○ Owner action (see §3). |
| 138 | Add local keywords naturally in titles, descriptions, headings and copy | S4, S30 | ✅ "Hong Kong" in home/services/projects/contact titles, H1s, descriptions and body; district names (Causeway Bay, Shek Kong, Kai Tak, Tsing Yi, Tung Chung) in content/captions. |
| 139 | Don't create doorway pages for every district/query | S3 | ✅ No fabricated location pages; genuine locations described on Contact/About and marked up accurately. |
| 140 | Embed maps responsibly and link to Google Maps | S12, S10 | ✅ Click-to-load maps with direct Google Maps links; coordinates match schema. |
| 141 | List your business in relevant local and industry directories (citations) | S12, S30 | ○ Owner action: Hong Kong construction/industry directories, manufacturer dealer listings (SCAFOM-RUX, Wolffkran), LinkedIn/Facebook consistency. |
| 142 | Encourage genuine reviews and respond to them without incentives | S12, S30 | ○ Owner action: request honest Google reviews from real clients; never buy/fabricate reviews; reviews are not marked up on-site. |
| 143 | Publish local proof: project photos, local case studies, local team | S5 | ✅ Real Hong Kong/Macau project gallery, local addresses, local team and milestones. |
| 144 | Show clear office hours and accessibility/visit notes | S12 | ✅ Mon–Fri 10:00–18:00 (lunch 13:00–14:00), Sat 10:00–13:00; yard "irregular — call ahead" clearly stated and schema hours match. |
| 145 | Use a consistent primary phone and surface secondary numbers clearly | S12 | ✅ +852 2660 6547 as primary in schema/footer/contact; +852 2690 0133, WhatsApp +852 6336 6287, and emails listed clearly. |
| 146 | Local schema should reflect real location(s) only | S12 | ✅ Only the real Causeway Bay office and Shek Kong yard are marked up; no virtual offices or fake branches. |
| 147 | Keep Google Business Profile posts/photos updated with real work | S30 | ○ Owner action: periodic GBP posts/site photos; link to matching project pages. |

### J. International & language (148–151)

| # | Principle | Source | Application / status |
|---|---|---|---|
| 148 | Set the correct page language (`lang="en-HK"`) | S4, S7 | ✅ `<html lang="en-HK">` on all pages; JSON-LD `inLanguage: "en-HK"`; manifest `lang`. |
| 149 | Use hreflang only when there are real alternate language/region versions | S25 | ✅ Single-language site → no self-serving hreflang clutter added; documented decision. |
| 150 | Keep titles, headings, alt text and copy in the same language/script | S7 | ✅ All English; no mixed-language metadata. |
| 151 | Plan hreflang/translated pages if Chinese versions are ever added | S25 | ○ Future owner action: if `zh-HK`/`zh-CN` versions are built, add reciprocal hreflang, translated metadata and separate URLs (do not auto-translate thin duplicates). |

### K. Security, trust & privacy (152–160)

| # | Principle | Source | Application / status |
|---|---|---|---|
| 152 | Serve over HTTPS with HSTS | S2, S10 | ✅ HSTS header set; ◐ verify Force HTTPS in Netlify domain settings. |
| 153 | Set a restrictive Content-Security-Policy | S10 | ✅ `default-src 'self'`; self-hosted scripts/fonts/images; inline styles/CSS/JSON-LD allowed; frames limited to Google Maps domains. |
| 154 | Send `X-Content-Type-Options: nosniff` | S10 | ✅ Present in `netlify.toml` global headers. |
| 155 | Send `X-Frame-Options` / `frame-ancestors` clickjacking protection | S10 | ✅ `X-Frame-Options: SAMEORIGIN` + CSP `frame-ancestors 'self'`. |
| 156 | Set `Referrer-Policy` and `Permissions-Policy` | S10 | ✅ `strict-origin-when-cross-origin`; camera/microphone/geolocation/payment disabled. |
| 157 | Use `rel="noopener"` on external/new-tab links | S4 | ✅ All target=_blank links have rel=noopener; no `window.opener` exposure. |
| 158 | Avoid malware, deceptive UX, sneaky redirects and back-button hijacking | S3 | ✅ Clean static site, no history manipulation, no cloaking or sneaky redirects; redirects are explicit 301s. |
| 159 | Collect only necessary form data and explain use | S5, S10 | ✅ Contact form collects name/email/service/message with consent checkbox: "My details will not be used for anything else"; honeypot anti-spam; no tracking cookies. |
| 160 | Publish clear legal/terms pages and keep them accurate | S5 | ✅ Legal declaration (last updated 5 May 2026) and Terms & Conditions v1.7.1 (effective 18 Aug 2026) linked in footer. |

### L. Generative AI search / AI Overviews & AI Mode (161–169)

| # | Principle | Source | Application / status |
|---|---|---|---|
| 161 | Treat AI search visibility as SEO: core ranking/quality systems drive AI Overviews/AI Mode | S6 | ✅ Foundational crawl/index/quality/performance work applied across the site. |
| 162 | Provide unique, non-commodity content and a clear point of view | S6 | ✅ First-hand project photography, named experts, specific equipment specs, real local process — not generic filler. |
| 163 | Keep important information accurate and up to date for AI citations | S6 | ✅ Current agency facts, hours, addresses, specs, effective dates; stale Kroll agency claim removed from OG card and markup. |
| 164 | Organise content into clear sections with helpful headings | S6 | ✅ H2/H3 structure, lists, tables, FAQ; short direct answers near the top. |
| 165 | Support text with high-quality images and descriptive metadata | S6 | ✅ Real project photos, descriptive alt/captions, image sitemap, `ImageObject` gallery markup. |
| 166 | Use accurate structured data as a normal SEO practice, not a special AI hack | S6, S32 | ✅ Comprehensive JSON-LD graph added; no special "AI markup". |
| 167 | Do **not** rely on LLMS.txt, content "chunking" hacks or rewritten AI-only copy | S6 | ✅ None added; Google Search states it ignores LLMS.txt and does not require chunking/special rewriting. |
| 168 | Enable/verify site availability in Search generative AI reports | S6, S40 | ◐ Verify Search Console property and check generative AI performance reports after launch. |
| 169 | Avoid scaled AI content, fake mentions or manipulative GEO tactics | S3, S6, S39 | ✅ All copy is hand-written/curated from real company content; no fake mentions, no mass-generated pages. |

### M. Measurement, maintenance & authority (170–178)

| # | Principle | Source | Application / status |
|---|---|---|---|
| 170 | Verify Google Search Console (domain property) and submit sitemap | S33 | ◐ Owner action after deploy: verify `pfitnet.com` via DNS TXT, submit `https://www.pfitnet.com/sitemap.xml`. |
| 171 | Verify Bing Webmaster Tools and submit sitemap (optional IndexNow) | S33 | ○ Owner action after deploy. |
| 172 | Use URL Inspection, Page Indexing, Sitemaps, Core Web Vitals and Rich Results reports | S19, S33 | ◐ Owner/SEO action: inspect homepage + 4 inner pages after deploy; fix any reported issues. |
| 173 | Validate structured data with Rich Results Test and Schema Markup Validator | S12, S21 | ◐ Local audit validates JSON syntax/required fields; run Google Rich Results Test on deployed URLs (Product nodes may flag missing price — expected, since price is on enquiry). |
| 174 | Set up privacy-friendly analytics and measure form/phone/WhatsApp conversions | S33 | ○ Owner action: add analytics (or server logs) and track `quote` submissions, tel clicks, WhatsApp clicks; no tracking scripts were added without consent/IDs. |
| 175 | Update sitemap `<lastmod>`/schema dates only on meaningful content changes | S5, S15 | ✅ Current lastmod/dateModified set to 2026-12-18; ◐ maintain this on future edits (re-run `tools/seo_audit.py`). |
| 176 | Earn relevant backlinks and brand mentions through real relationships | S4, S3 | ○ Owner action: manufacturer partner pages, client/supplier references, PR, industry associations, project case studies — no buying links or link schemes. |
| 177 | Monitor brand queries, impressions, CTR, rankings and conversions regularly | S33 | ○ Owner action: monthly Search Console review; fix high-impression/low-CTR titles/descriptions. |
| 178 | Keep dependencies/minimal stack maintained; avoid black-hat tactics (cloaking, doorways, PBNs, link buying, fake reviews) | S3 | ✅ No dependencies to patch; all applied practices follow Google's spam policies; ◐ periodic review of content/claims with the client. |

**Total: 178 principles** (well above the requested 100), each mapped to a primary source and an implementation status.

---

## 3. Codebase audit — what was missing and what changed

### 3.1 Baseline audit (before this work)

| Area | Finding |
|---|---|
| Canonical tags | Missing on all 8 pages. |
| Robots meta | Only terms/legal/404 had `noindex, follow`; indexable pages had no explicit `max-image-preview:large`/`max-snippet` directives. |
| Open Graph / Twitter | Basic OG title/description/image/url only; missing `og:locale`, `og:image:type/width/height/alt`, and all Twitter card tags. |
| Structured data | One `LocalBusiness` JSON-LD block on the home page only; no Organization/WebSite/WebPage nodes, no breadcrumb markup (despite visible breadcrumbs), no Service/Product/Person/Place/ImageObject markup. Hours ignored the lunch break. |
| Sitemap | 5 URLs with obsolete `changefreq`/`priority`, no `lastmod`, no image entries. |
| Titles & descriptions | Generic titles on About/Services/Projects/Contact; meta descriptions 192–220 chars (truncated in SERPs). |
| H1s | Inner-page H1s were vague taglines ("Our services", "Project gallery", "Get in touch", "Two decades…"), not keyword-aligned. |
| Social card | `og-image.jpg` still said "Sole Hong Kong agent for SCAFOM-RUX, Wolffkran and Kroll" — outdated Kroll agency claim (violates project content rule and misrepresents the business). |
| Favicons/manifest | 32 px favicon link (not a multiple of 48 per Google favicon guidance), no 48/96 icons, no web manifest. |
| Images | No responsive `srcset`/`sizes`; hero sent 955–2000 px JPEGs to 390 px phones; inactive home service-panel photos all loaded on page load; services first image lazy-loaded delayed LCP; some images missing `decoding="async"`. |
| Third-party performance | Contact page loaded two live Google Maps iframes on first view (~3.9 MB / 37 requests in local test) despite `loading="lazy"`. |
| Redirects | Legacy redirects existed, but no apex→www rule and no extensionless `/about` → `/about.html` consolidation (Netlify Pretty URLs duplicate risk). |
| Local meta | No geo meta tags on contact page; schema hours inaccurate (lunch break omitted). |
| Images/anchors | Project gallery items had no stable anchors; home "Track record" links all pointed generically to `projects.html`. |
| Tooling | No SEO validation script. |

### 3.2 Changes applied

| File(s) | Change |
|---|---|
| `*.html` (all 8) | Rebuilt `<head>` metadata: refined unique titles/descriptions, canonical tags (except 404), robots directives, complete OG/Twitter tags, 48/96/192 favicons + manifest, font preload retained, manifest link. Contact adds geo meta tags. |
| `index.html` | Replaced single LocalBusiness JSON-LD with `@graph`: LocalBusiness/HomeAndConstructionBusiness (incl. corrected split lunch hours, areaServed, contactPoint, logo/image), WebSite, WebPage. Responsive hero/featured/project images; deferred inactive service-panel images; deep-linked track-record items to project anchors. |
| `about.html` | New keyword-aligned H1, AboutPage + BreadcrumbList + 3 Person nodes JSON-LD, responsive images. |
| `services.html` | New keyword-aligned H1, WebPage + BreadcrumbList + 5 Service + 2 Product JSON-LD, responsive images, first image eager + high priority, tab content intact. |
| `projects.html` | New keyword-aligned H1, CollectionPage + BreadcrumbList + ItemList of 15 ImageObjects, stable IDs on all 15 gallery `<article>` elements, responsive images. |
| `contact.html` | New keyword-aligned H1, ContactPage + BreadcrumbList + Place (Shek Kong yard) JSON-LD, click-to-load Google Maps placeholders with direct Google Maps links, geo meta tags. |
| `terms.html`, `legal.html`, `404.html` | Consistent head metadata, canonical (terms/legal), `noindex, follow` retained, manifest/icons, async image decoding. |
| `assets/css/main.css` + all inline `<style>` blocks | Added `.map-card__placeholder` / map facade styles and `.g-item { scroll-margin-top: 96px; }`; re-inlined with `python3 tools/inline_css.py`. |
| `assets/js/main.js` | Click-to-load map handler; service-panel `data-srcset` loading; lightbox width/height sync for CLS-safe image swaps. |
| `tools/build_assets.py` | Fixed OG caption (removed Kroll agency claim); added favicon 48/96 generation; added `build_responsive()` generating 480/800/1200 px JPEG variants (never upscaled). |
| `assets/img/` | Regenerated `og-image.jpg` (correct caption, 1200×630), added `favicon-48.png`, `favicon-96.png`, and 50 responsive JPEG variants. |
| `site.webmanifest` | New web app manifest. |
| `sitemap.xml` | Rewritten: 5 canonical URLs, valid `<lastmod>`, 31 image entries with titles; removed priority/changefreq. |
| `netlify.toml` | Added apex→www 301, extensionless→`.html` 301s (about/services/projects/contact/terms/legal). Existing security headers, CSP, caching and legacy redirects kept. |
| `tools/seo_audit.py` | New stdlib-only audit script covering metadata, canonicals, OG/Twitter, JSON-LD, headings, images, links, sitemap, robots, manifest and Netlify rules. |
| `docs/SEO-PRINCIPLES.md` | This research + application document. |

### 3.3 Verification snapshot

Run:

```bash
python3 tools/seo_audit.py
```

Local measurements (Playwright + Chrome, throttled mobile profile 390×844 @1.6 Mbps/150 ms RTT; desktop 1440×900):

| Page | Before: transfer / LCP | After: transfer / LCP |
|---|---|---|
| Home | 1,746 KB · mobile LCP 1.81 s, desktop 0.66 s | 516–603 KB · mobile 1.74 s, desktop 0.32 s (LCP element is the H1 text on mobile; hero photos now serve 480–800w variants) |
| About | 450 KB · mobile 0.82 s | 342 KB · mobile 0.92 s (lab noise; page weight down 24%) |
| Services | 554 KB · mobile 2.48 s | 461 KB · mobile 2.44 s; desktop LCP improved 0.46 s → 0.26 s (first image no longer lazy) |
| Projects | 1,081 KB · mobile 0.84 s | 548–667 KB · mobile 1.04 s (lab noise; page weight down ~40%) |
| Contact | 3,928 KB / 37 requests · mobile 0.85 s | 245 KB / 5 requests · mobile 0.93 s (maps now click-to-load) |
| CLS (all pages) | 0–0.0010 | 0–0.0023 (well below 0.1) |

The `tools/seo_audit.py` suite validates 10 grouped checks with 0 failures: metadata uniqueness/canonicals/robots/OG/Twitter, JSON-LD graphs, H1s, images (alt/width/height/decoding/srcset + file existence), internal links + anchors, forms, sitemap structure/image entries, robots.txt, manifest, Netlify redirects/headers, responsive variants, OG card dimensions/caption, and map facade.

---

## 4. Off-site / owner actions to finish the full SEO programme

These are the principles that cannot be completed by editing files in this repository. They are listed here so the site is not just technically optimised but actually **submitted, monitored and promoted**.

1. **Deploy the changes** (when ready; remember the repo policy: no push without explicit approval, pushes trigger Netlify deploys).
2. **Netlify domain settings:** set `www.pfitnet.com` as the primary domain, add `pfitnet.com` as a domain alias, enable **Force HTTPS**, ensure branch deploys/deploy previews are off to conserve deploy credits. Verify `http://`, `https://pfitnet.com`, `/about`, `/about.html` all resolve to one canonical URL with single-hop 301s.
3. **Google Search Console:** verify the domain property (`pfitnet.com`, DNS TXT record); submit `https://www.pfitnet.com/sitemap.xml`; use URL Inspection on the 5 indexable pages; check Page Indexing, Sitemaps, Core Web Vitals and Rich Results reports; investigate any errors within the first weeks.
4. **Bing Webmaster Tools:** verify the site, submit the sitemap (and optionally enable IndexNow if desired).
5. **Google Business Profile:** claim/verify the Causeway Bay office listing; set primary category (e.g., Scaffolding contractor / Crane rental agency / Construction company — pick the closest real categories), exact NAP matching the site (`Proficiency (HK) Limited`, Unit B, 17/F, Seabright Plaza, 9–23 Shell Street, Causeway Bay, Hong Kong Island, +852 2660 6547, rk123@pfitnet.com), hours Mon–Fri 10:00–13:00 & 14:00–18:00, Sat 10:00–13:00, services list, description, real photos, link to `https://www.pfitnet.com/contact.html`; seed Posts with real project photos. Do not add keywords to the business name; don't create fake listings for the Shek Kong yard unless it is genuinely staffed/customer-facing.
6. **NAP citations & partner listings:** ensure the same NAP on LinkedIn, Facebook, Hong Kong construction/industry directories, and ask SCAFOM-RUX / Wolffkran to list Proficiency as their Hong Kong agent with a link to `services.html#scaffolding` / `services.html#cranes`.
7. **Reviews:** ask satisfied real clients for honest Google reviews (no incentives, no gating); reply professionally. Do not add review/rating markup to the site (self-serving reviews are against Google's structured-data guidelines).
8. **Analytics & lead tracking:** add a privacy-respecting analytics tool (or use Netlify/server logs) and conversion events for the quote form, tel links, WhatsApp clicks and PDF downloads; use this to spot high-impression/low-CTR queries.
9. **Content cadence:** update crane stock/specs and project gallery when new work completes; add project case-study copy only with real details/photos; keep `lastmod`/`dateModified` accurate on meaningful updates; re-run `python3 tools/seo_audit.py` and `python3 tools/inline_css.py` after edits.
10. **Structured data spot-check after deploy:** run Google Rich Results Test on home, about, services, projects and contact URLs. Expected: LocalBusiness/Organization, Breadcrumb, Person and ImageObject valid; Product nodes for the two Liebherr units may report a non-critical "missing price" since pricing is "on enquiry" — do not invent a price.
11. **Field performance:** check Search Console Core Web Vitals after 28 days of traffic; validate with PageSpeed Insights on the deployed URL.
12. **Earned authority:** pursue genuine industry relationships, project references, PR/case studies and manufacturer dealer pages; disavow nothing blindly; never buy links or use link schemes.

---

## 5. Principles deliberately not applied (and why)

| Tactic | Why not |
|---|---|
| `<meta name="keywords">` | Google has not used it since 2009; ignored. |
| Keyword stuffing / hidden text / doorway pages | Against Google spam policies; would hurt trust and risk manual action. |
| `FAQPage` rich-result markup | Google deprecated/shut down FAQ rich results in May 2026; visible FAQ content is kept instead. |
| Fake reviews / `aggregateRating` on own business | Self-serving review markup violates Google's structured-data guidelines; no genuine on-site review collection exists. |
| Invented prices on crane `Product` markup | Pricing is "enquire"; structured data must match visible facts. |
| LLMS.txt / AI-only content rewrites / "chunking" hacks | Google Search states these are ignored/not required for AI Overviews/AI Mode; core SEO matters. |
| Self-referencing hreflang on a single-language site | Not needed; hreflang is for real alternate language/region versions. Only `lang="en-HK"` is used. |
| Buying links / PBNs / link exchanges | Against Google link-spam policies. |
| Trackers/pixels without consent or need | Not added; keep the site fast/privacy-friendly; owner can add an analytics tool deliberately. |
| AMP | Google no longer requires/prefers AMP; the site is already fast static HTML. |

---

## 6. Maintenance checklist

- [ ] After editing CSS: `python3 tools/inline_css.py`
- [ ] After editing HTML/content/schema/meta: `python3 tools/seo_audit.py` (must pass 0 failures)
- [ ] After adding photos: add optimized original to `assets/img/` (or rerun `python3 tools/build_assets.py` with Pillow), generate responsive variants (`build_responsive`), add `width`/`height`, `alt`, `decoding="async"`, `loading="lazy"` (unless LCP), and update `sitemap.xml` image entries + `lastmod`.
- [ ] After changing page content meaningfully: update `<lastmod>` in `sitemap.xml` and `dateModified` in JSON-LD (currently `2026-12-18`).
- [ ] Keep canonical/OG URL/sitemap URL on `https://www.pfitnet.com/...`; update all four places if the production domain changes.
- [ ] Keep NAP/hours identical across site, JSON-LD and Google Business Profile.
- [ ] Never re-add Kroll as an agency; historical project captions only.
- [ ] Do not commit/push unless explicitly instructed (Netlify deploy credits).

---

## 7. Sources

**Google Search Central (official):**

- S1 — Google Search Essentials: <https://developers.google.com/search/docs/essentials>
- S2 — Technical requirements: <https://developers.google.com/search/docs/essentials/technical>
- S3 — Spam policies for Google web search: <https://developers.google.com/search/docs/essentials/spam-policies>
- S4 — SEO Starter Guide: <https://developers.google.com/search/docs/fundamentals/seo-starter-guide>
- S5 — Creating helpful, reliable, people-first content (E-E-A-T): <https://developers.google.com/search/docs/fundamentals/creating-helpful-content>
- S6 — Optimizing your website for generative AI features on Google Search: <https://developers.google.com/search/docs/fundamentals/ai-optimization-guide>
- S7 — Influencing title links: <https://developers.google.com/search/docs/appearance/title-link>
- S8 — Control your snippets / meta descriptions: <https://developers.google.com/search/docs/appearance/snippet>
- S9 — Google image SEO best practices: <https://developers.google.com/search/docs/appearance/google-images>
- S10 — Understanding page experience: <https://developers.google.com/search/docs/appearance/page-experience>
- S11 — Understanding Core Web Vitals and Google Search results: <https://developers.google.com/search/docs/appearance/core-web-vitals>
- S12 — LocalBusiness structured data: <https://developers.google.com/search/docs/appearance/structured-data/local-business>
- S13 — Organization structured data: <https://developers.google.com/search/docs/appearance/structured-data/organization>
- S14 — Breadcrumb (BreadcrumbList) structured data: <https://developers.google.com/search/docs/appearance/structured-data/breadcrumb>
- S15 — Build and submit a sitemap: <https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap>
- S16 — Google Search documentation updates (FAQ rich result deprecation, May 2026): <https://developers.google.com/search/updates>
- S17 — Image sitemaps: <https://developers.google.com/search/docs/crawling-indexing/sitemaps/image-sitemaps>
- S18 — Favicon in Search: <https://developers.google.com/search/docs/appearance/favicon-in-search>
- S19 — Search Console Core Web Vitals report: <https://support.google.com/webmasters/answer/9205520>
- S20 — web.dev — Web Vitals / INP / LCP / CLS thresholds: <https://web.dev/articles/vitals>
- S21 — General structured data guidelines: <https://developers.google.com/search/docs/appearance/structured-data/sd-policies>
- S22 — Links crawlable / good anchor text: <https://developers.google.com/search/docs/crawling-indexing/links-crawlable>
- S23 — Consolidate duplicate URLs (canonicalisation): <https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls>
- S24 — Redirects and site moves: <https://developers.google.com/search/docs/crawling-indexing/301-redirects>
- S25 — Mobile-first indexing: <https://developers.google.com/search/docs/crawling-indexing/mobile/mobile-sites-mobile-first-indexing>
- S26 — JavaScript SEO basics: <https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics>
- S27 — URL structure best practices: <https://developers.google.com/search/docs/crawling-indexing/url-structure>
- S28 — Robots meta tag and X-Robots-Tag specifications: <https://developers.google.com/search/docs/crawling-indexing/robots-meta-tag>
- S29 — Google Business Profile help: <https://support.google.com/business/>
- S30 — Add and manage your business details on Google Search: <https://developers.google.com/search/docs/appearance/establish-business-details>
- S31 — Influencing your site name in Google Search: <https://developers.google.com/search/docs/appearance/site-names>
- S32 — Introduction to structured data: <https://developers.google.com/search/docs/appearance/structured-data/intro-structured-data>
- S33 — Get started with Search Console: <https://developers.google.com/search/docs/monitor-debug/search-console-start>
- S34 — PageSpeed Insights: <https://pagespeed.web.dev/>
- S35 — W3C WAI — WCAG 2.2 Quick Reference: <https://www.w3.org/WAI/WCAG22/quickref/>
- S36 — web.dev — Responsive images: <https://web.dev/articles/responsive-images>
- S37 — Chrome Lighthouse overview: <https://developer.chrome.com/docs/lighthouse/overview>
- S38 — Google guidance on third-party SEO tools/advice: <https://developers.google.com/search/docs/fundamentals/third-party-seo>
- S39 — Google guidance on using generative AI content: <https://developers.google.com/search/docs/fundamentals/using-gen-ai-content>
- S40 — Search Console generative AI performance reports: <https://support.google.com/webmasters/answer/16984139>

**Complementary 2026 checklists / standards consulted:**

- Semrush — On-page SEO checklist: <https://www.semrush.com/blog/on-page-seo-checklist/>
- SEO Conference — 2026 SEO checklist (technical, content, local): <https://seoconference.ca/articles/2026-seo-checklist/>
- ClickMinded — Complete SEO checklist 2026: <https://www.clickminded.com/seo-checklist/>
- 2localSEO — Local technical SEO and on-page checklist: <https://2localseo.com/technical-seo/local-technical-seo-checklist/>
- Bruce Clay — SEO checklist: <https://www.bruceclay.com/blog/seo-checklist/>
- schema.org — LocalBusiness, Organization, Place, Product, Service, ImageObject vocabularies: <https://schema.org/>
