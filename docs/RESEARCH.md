# Website Design Research — Proficiency (HK) Limited rebuild

**Prepared:** December 2026 · **Revised:** 17 December 2026 after client design review (display serif removed — Archivo only; single white background on every page; scroll-triggered section load-ins; navbar rebuilt with a Home link and an interactive Services dropdown; client and agency sections rebuilt; Kroll Cranes removed as an agency; round 3: full-viewport hero with scroll-down arrow and client-specified headline, no sticky elements, load-in delay removed, 3-column commitments and filled right-hand columns; round 4: Cranes moved from the navbar into a sub-tab of Services › Cranes, Publications page removed, section top padding tightened; round 4b: the top navigation bar was restored (fixed, tucks up slowly after 30 px of downward scroll, returns on scroll-up/top) while the Services page's section tabs (Scaffolding … FAQ) became a vertical sidebar beside the service content; round 5: CSS inlined into every page to eliminate the unstyled flash on page changes, and the Terms & Conditions page renders the full document as HTML instead of an embedded PDF iframe; round 9: brighter orange theme, centred stats with justified captions, "Our Partners" with Wolffkran primary on the left, "Why Proficiency" as the big heading with a vertical photo, and two Featured Projects in orange pop-out photo boxes left/right; round 10: plain box-shadow pop-out boxes flush to the outer screen edge and sliding in from their side, with every scroll reveal triggered on a line 3/4 down the viewport; round 12: the full-bleed background-illustration hero was discarded and the hero rebuilt around first-sight clarity, based on the top-50 hero study in HERO-RESEARCH.md (via an editorial two-plate cover); round 13: taste pass with Emil Kowalski's `emil-design-eng` skill — boxed cards, numbered kickers, arrow chips, bullet dashes, per-child stagger and the looping scroll button removed, one entrance per container with a strong ease-out, press feedback and hover-gated hover motion; round 14: hero rebuilt on the client's sketch concept — four tall photographs in two pairs with a white radial glow behind each half of the split headline and a hover pop on each photo; round 15: hero reduced to exactly four equal edge-to-edge vertical photos filling the screen below the navbar (one uniform gap, no pairs, no glow, no copy/CTAs/cue) with only "Metal Scaffolding" (left) and "Crane Dealer" (right) in large white type with heavy drop shadows and the hover pop kept; round 16: the four photos swapped for native 2:3 portrait stock photographs (Pexels License), gaps widened, a white frame left on the left, right and below the wall, both hero words stacked on two lines with `<br>` at a larger size, and hover expansion eased from 1.06 to 1.03).
**Scope:** (1) what makes a website feel premium, (2) design patterns that make a site read as "AI-generated" and should be avoided, (3) what a good business website should always include — and how each finding was applied to the new pfitnet.com build.

---

## 1. What makes a website feel premium

Premium is not a visual style; it is the visible result of discipline and restraint. Across the sources reviewed (see §6), the same handful of principles recur:

| # | Principle | What the research says | How this site applies it |
|---|-----------|------------------------|--------------------------|
| 1 | **Generous whitespace** | Empty space is the fastest signal of confidence and perceived value. Premium brands leave 40–60% of a layout empty; crowded pages instantly read as cheap (ogblocks; webwavers; Kaeon). | Generous section spacing (tops 60–108 px, bottoms 76–132 px, ≥ 150 px of whitespace between home sections) so every section reads as its own block, 12-column grid with wide gutters, one idea per section, no content clutter. |
| 2 | **Typography does the heavy lifting** | Typeface choice, size ratios (1.25–1.5 scale), line-height and letter-spacing drive perceived quality more than decoration (ogblocks; webwavers). | **One family: Archivo** (variable grotesque, 100–900 weight, 62–125% width) for display, UI and numerals — a second display serif was tried and removed at client review. Contrast comes from scale, weight, width and tracking (display tracking −0.03 to −0.045 em), balanced line breaks (`text-wrap: balance`). Self-hosted `.woff2` (88 KB). |
| 3 | **Restrained palette** | Top-tier sites use 2–3 core colours; vibrancy comes from contrast, not quantity (ogblocks). Colour schemes shape perceived value and brand positioning (NN/g). | One white paper background `#FFFFFF` on every page and section (no tinted bands), warm grey ink, near-black `#131518`, and one bright, light safety orange `#FF7E29` (buttons `#FF8A3D` with dark `#1A1208` text = 7.9:1; small accent text `#C8470A` = 4.8:1) so text always passes WCAG AA. Orange appears on CTAs, markers, active states, the featured-project photo boxes and small accents. |
| 4 | **Strong visual hierarchy** | Clear hierarchy tells the eye what to read first, second, third; poor hierarchy feels cluttered (NN/g visual hierarchy). | Every page: one `h1` → `h2` → `h3`, an editorial "margin note" beside section headings, large numbers for proof points, one primary CTA per screen. |
| 5 | **Grid & alignment discipline** | Consistent grids, spacing and alignment create rhythm; even small misalignments lower perceived quality (webwavers). | Single 12-column grid (max 1320 px), spacing tokens via `clamp()`, hairline rules (`#E4E2DC`) instead of boxes and shadows. |
| 6 | **Real imagery with intent** | Blurry stock photos and pixelated logos destroy a premium layout; real photos of the actual work and people build trust (ogblocks; Studio Mesa). | 24 real photographs and 10 logos (8 contractors/developers + 2 manufacturers) — captured from pfitnet.com and upgraded from official websites / vector sources where available, captioned like an architectural monograph. No stock photography, no illustrations. |
| 7 | **Purposeful micro-interactions** | Subtle hover states, staggered reveals and smooth transitions separate polished sites from static ones — *but* over-animation is worse than none (ogblocks; Paralect). | Interactive top navigation bar (Services dropdown; slides up slowly after 30 px of downward scroll and returns on scroll-up or near the top), arrow nudges on buttons, image zoom on hover, hover-to-switch service imagery, count-up statistics, lightbox transitions, and a staggered load-in for each section as it scrolls into view (1.2 s, no delay; hover feedback ≤ 650 ms), transform/opacity only. |
| 8 | **Consistency** | Reusing uniform buttons, cards, nav and spacing builds subconscious trust (ogblocks). | Shared stylesheet, same header/footer/CTA band on every page, two button shapes, one set of inline SVG icons. |
| 9 | **Editorial art direction** | Premium sites feel authored: captions with rules, numerals, asymmetry, a point of view. | Left-aligned, full-viewport editorial hero (not a centred template) with a scroll-down prompt, captioned figures with orange rules, an Archivo statement of the company's own charter, numbered sections, a hairline matrix for client logos and editorial two-column agency cards. |
| 10 | **Performance is part of the look** | Slow pages feel broken regardless of styling (Studio Mesa: aim <3 s load; compress images). | No framework, no external requests except Google Maps (lazy iframes). One small JS file (22 KB uncompressed), one CSS file, one self-hosted font, JPEGs 22–380 KB with `loading="lazy"` and explicit dimensions (no layout shift). |

---

## 2. Design tells that make a page feel "AI-generated" — and how we avoided them

Primary reference: Paralect, *Signs of AI slop in design* (21 patterns), cross-checked with Anthropic's frontend-design guidance and practitioner discussions. Each pattern is harmless on its own; together they signal "nobody designed this".

| # | AI tell | Why it reads as AI | Rule adopted here |
|---|---------|--------------------|-------------------|
| 1 | Coloured stripe on rounded cards | Models add side stripes to make plain boxes "designed"; readers learn to ignore them. | No card stripes. One orange left rule is used on a genuine callout (publications note) and as a caption marker. |
| 2 | Borders around every block | Boxes inside boxes turn a page into a grid of lines. | Grouping by whitespace and hairlines; no bordered cards at all. |
| 3 | Coloured italic serif word inside a bold sans headline | The current "premium shortcut"; adds a second font and colour for no reason. | No second typeface at all. One family (Archivo) throughout; emphasis comes from size, weight and spacing. |
| 4 | All-caps "eyebrow" above every heading | Adds a line to read that names what the reader can already see. | No eyebrow labels above headings. Section headings use a plain-language margin note in a side column (editorial, not decorative); uppercase only on footer column headings. |
| 5 | Meaningless badges, pills and dots | "NEW / BETA / LIVE" chips everywhere. | Badges exist only where functional: gallery filter buttons with counts, category tags that explain what a project is. |
| 6 | Monospace labels and inputs | Monospace is borrowed from dev tools and now flags a template. | No monospace. Tabular numerals on specs and stats only. |
| 7 | Numbers written as words | People scan for digits. | "24 hours", "1 day", "200 tonnes", "60 m", "2650 kg", "Est. 2004". |
| 8 | Long noun-stack titles | Reads like a product category, not a promise. | Headlines are short and concrete. The home hero uses the client-specified positioning line, "Professional Metal Scaffolding Sale & Rental and Crane Dealer", set as a tight four-line Archivo block with "Metal Scaffolding" and "Crane Dealer" extra-bold (weight 800 vs 600) so the offer and role stand out. Services is deliberately the second home section (right after the hero/stats strip) and is titled simply "Our Services". |
| 9 | Emoji as icons | Inconsistent across devices, chat-like tone. | Zero emoji (the old site used ☎ ✉). One hand-drawn inline SVG icon set, 1.6 px stroke. |
| 10 | Placeholder avatars / grey logo boxes | Initials in circles and empty frames look unfinished. | Real logos, real photos, typographic name plates for leadership (no fake avatars). |
| 11 | Overstuffed screens | Every element costs the model nothing, so it adds more. | One goal per section; removed carousels, repeated taglines and duplicate buttons from the old site. |
| 12 | Labelled visual metaphors | Abstract diagrams that need labels to make sense. | No abstract diagrams; show real photography and real specs. |
| 13 | Text-only "demos" | Describing instead of showing. | Services show actual project photos; cranes show spec tables and the real catalogue PDF. |
| 14 | Glassmorphism cards | Blur lowers contrast and slows pages; only valid for overlays. | Solid white navigation bar; no frosted cards. |
| 15 | Same radius and shadow on everything | When button, card and input look alike, affordances collapse. | 2 px radius on buttons/inputs only; photos and sections are square; no drop shadows anywhere. |
| 16 | Light grey text on white | Looks calm in screenshots, fails outdoors and fails WCAG. | Body/muted text is `#3C4148` / `#565C64` (10.3:1 and 6.75:1 on white). Only placeholders are lighter. |
| 17 | Motion with nothing to say | Pulsing dots, looping marquees, bouncing buttons. | No looping animation, no logo marquee. Motion happens only in response to the user or once on entry. |
| 18 | Heavy scroll-reveal on every block | Fast scrollers see blank space; if JS fails, content never appears. | **Client-requested exception, done defensively:** each section's content blocks rise in once when their top crosses a line 3/4 of the way down the viewport — so the load-in is visible on screen (1.2 s, 34 px, no delay; blocks taller than two viewports fade only). Content is real DOM from the start, fully visible without JS and under `prefers-reduced-motion`; an observer-independent scroll fallback covers any missed item, and no global timer fires, so every section still animates whenever it is reached. The hero plays its own entrance immediately. |
| 19 | Unverifiable proof | Round numbers, anonymous testimonials. | Real client logos (Leighton, Build King, Dragages, Hip Hing, New World, SHK Properties, Paul Y, Sunley), real named leadership, verifiable project captions and manufacturer agencies. |
| 20 | Purple/blue gradients | Default "AI startup" look. | Brand-faithful white / grey / orange only. |
| 21 | Glow, neon and grid lines on dark | Template sci-fi styling. | None. The only dark surface is the charcoal footer. |

**Copy rules applied:** no "elevate / unlock / seamless / cutting-edge / in today's fast-paced world"; active voice; concrete nouns and numbers; sentence case; British/Hong Kong spelling ("tonnes", "programme", "metres"); punctuation and spacing normalised.

---

## 3. What a good website should always include

Synthesised from Studio Mesa's small-business checklist, NN/g credibility research, Baymard's form research, WCAG 2.1 AA guidance and web.dev motion guidance.

### 3.1 Structure & content
- [x] **Clear above-the-fold answer**: who, what, where, proof, one primary CTA (hero: proposition + 3 proof facts + "Request a quotation").
- [x] **Dedicated pages per topic** with descriptive URLs: Home, About, Services, Cranes on Sale, Projects, Publications, Contact, Legal, Terms, 404.
- [x] **Services explained with scope, outcomes, and next step** (5 service blocks + process + FAQ).
- [x] **Real About page**: founding year, story, values, partners, named leadership.
- [x] **Proof throughout**: client logos, statistics, project gallery with captions, downloadable manufacturer catalogue.
- [x] **Working legal pages**: Legal Declaration (HTML) and Terms & Conditions v1.7.1 (TOC + embedded PDF + download).
- [x] **404 page** with routes back to safety.

### 3.2 Navigation
- [x] 5 top-level items in the **top navigation bar** (Home, About, Services, Projects, Contact) plus a "Request a quote" button, with **Services** opening an interactive dropdown (5 services + Cranes on sale) on hover, click and keyboard (Enter / Arrow keys / Escape). Cranes live inside Services as a sub-tab (Crane sales & rental | Cranes on sale); Publications was removed.
- [x] Top navigation bar is fixed, shows the current page (orange underline) and slides up out of view slowly (0.8 s) once the visitor has scrolled down 30 px, reappearing when scrolling back up 30 px or returning to the top 30 px; on ≤ 980 px the same bar shows the brand and a thumb-friendly hamburger menu with Services sub-links, Esc/focus handling and body scroll lock.
- [x] Services page: the seven section tabs (01 Scaffolding … 07 FAQ) form a **vertical sidebar** to the left of the content (sticky on desktop, horizontal scrollable row on mobile) with scroll-spy highlighting.
- [x] Full-viewport home hero (`min-height: calc(100svh − header)`) with a circular scroll-down arrow linking to the stats strip; no border/line at the fold.
- [x] Breadcrumbs on sub-pages; the Services tab sidebar is the only sticky element on the site; footer sitemap.
- [x] Phone and email as `tel:` / `mailto:` links; WhatsApp click-to-chat.

### 3.3 Trust & credibility (NN/g)
- [x] Professional, consistent design; no typos or broken links (validated).
- [x] Real, specific, current content; leadership named with roles.
- [x] Outbound links to LinkedIn and Facebook; manufacturer and client logos.
- [x] Contact details in the footer of every page (address, two phone lines, email).
- [x] HTTPS-ready static site; privacy/consent microcopy next to the form.

### 3.4 Web forms (Baymard / Luke Wroblewski)
- [x] Labels above fields; required fields marked with `*` and optional fields marked "(optional)".
- [x] Single name field, single email field, single phone field (no artificial splits); inputs sized to expected content.
- [x] On-blur validation + positive clearing while typing; errors placed directly below the field with `aria-invalid` and `aria-describedby`; never disables the submit button.
- [x] Button copy states the outcome ("Send enquiry"); success panel explains exactly what happens next.
- [x] Secondary channel (WhatsApp) offered next to the form; query-string prefill so "Enquire pricing" on a crane arrives with the crane and service already filled in.
- [x] No backend required: submitting composes a pre-filled email to rk123@pfitnet.com (cc harry@pfitnet.com) and offers a WhatsApp version. See README for swapping in Formspree/Netlify Forms.

### 3.5 Motion
- [x] Motion for feedback, hierarchy and section transitions: Services dropdown, the top bar's 0.8 s slide-away/return, hover states, home hero-only load-in (fontTools-generated inline SVG lockup: PROFICIENCY on top, (HK) LIMITED below shifted so only ncy horizontally overlaps (HK); glyph outlines draw on via stroke-dashoffset then fill from paper colour; the 3D pull-back (540 ms) starts slow and accelerates away with `--ease-in` (no slow-out); paired left/right slide-in uses `--ease-in-out`, starts 80 ms into the pull-back and enters while the lockup is still large/receding; rows sit 8 viewBox units further apart (`ROW_GAP_EXTRA`); ~2.34 s total, reduced-motion safe; hover-gated photo pop 450 ms, scale 1.03, with press feedback), one fade-rise per section on scroll (1.2 s duration, no delay, `transform` + `opacity` only; triggered when the block top crosses the line 3/4 down the viewport), and the Featured Projects orange boxes sliding in from the left/right edge on reveal.
- [x] `prefers-reduced-motion` honoured in both CSS and JS (no section load-in attributes are added, counters jump to final values, smooth scroll off); a debounced scroll fallback reveals any on-screen item the observer misses, without a global timer that would spoil later sections.
- [x] No auto-playing carousels or continuous motion — nothing needs a pause control.

### 3.6 Accessibility (WCAG 2.2 AA targets)
- [x] Skip link, semantic landmarks (`header`, `nav`, `main`, `footer`, `figure/figcaption`), one `h1` per page, logical heading order, dropdown toggle with `aria-expanded` / `aria-controls`.
- [x] Text contrast ≥ 4.5:1 (computed: ink 18.3:1, body 10.3:1, muted 6.75:1, accent text 5.2:1, white-on-orange button 4.8:1).
- [x] Keyboard-operable menus, accordion, filters, lightbox (`<dialog>` with Esc, arrow keys, focus return).
- [x] Visible focus rings (`:focus-visible`), descriptive link text, descriptive `alt` text on every image, labels on every input, `aria-expanded` / `aria-controls` on disclosures, live regions for gallery status and form status.
- [x] Responsive down to 320 px; no horizontal overflow at 1440 / 820 / 390 px (tested).

### 3.7 Performance, SEO & technical
- [x] One self-hosted font with preload (88 KB); CSS inlined into every page (zero external stylesheet request → the first paint is styled, no FOUC on navigation); no render-blocking third-party requests; lazy-loaded images and iframes; explicit width/height attributes.
- [x] Unique `<title>`, meta description and Open Graph tags per page; JSON-LD `LocalBusiness` on the home page; `robots.txt`, `sitemap.xml`, favicon and apple-touch-icon, web manifest-ready icons, `.nojekyll`.
- [x] Canonical production URLs point to `https://www.pfitnet.com/...` — update if the first deployment lives elsewhere (see README).
- [x] Static hosting friendly (GitHub Pages, Cloudflare Pages, Netlify, S3); no build step.

---

## 4. Design direction for Proficiency (HK) Limited

### 4.1 Concept — "Swiss industrial editorial"
A working construction specialist with 20+ years behind landmark projects deserves the confidence of an architecture monograph rather than a brochure template: one continuous white page with an interactive top navigation bar, strong Archivo headlines, hairline rules, numbered lists, uncropped documentary photographs shown in frames that match their orientation, and safety orange used the way it is used on site — sparingly and with meaning.

### 4.2 Design tokens

| Token | Value | Use | Contrast on white |
|-------|-------|-----|-------------------|
| `--paper` | `#FFFFFF` | Page background | — |
| `--surface` | `#F5F4F1` | Alternating bands, form panel | — |
| `--ink` | `#131518` | Headlines, primary text | 18.3 : 1 |
| `--body` | `#3C4148` | Paragraphs | 10.3 : 1 |
| `--muted` | `#565C64` | Captions, meta | 6.75 : 1 |
| `--line` / `--line-2` | `#E4E2DC` / `#CFCCC4` | Hairline rules | decorative |
| `--accent` | `#FF7E29` (soft `#FF9A55`) | Photo boxes, rules, markers, active bars | graphics only |
| `--accent-ink` | `#C8470A` | Small accent text on white | 4.81 : 1 |
| `--accent-btn` | `#FF8A3D` (hover `#FF7A1F`) | Primary buttons with dark `--on-accent #1A1208` text | 7.90 : 1 |
| `--accent-on-dark` | `#FF9A5C` | Orange text on charcoal footer | 8.49 : 1 |
| `--charcoal` | `#16181B` | Footer only | white 17.8 : 1 |

**Type scale (one family):** display `clamp(2.7rem, 5.9vw, 5.35rem)` weight 600, width 106% / h2 `clamp(1.95rem, 3.9vw, 3.3rem)` weight 600 / h3 `clamp(1.25rem, 1.95vw, 1.65rem)` weight 600 / lede `clamp(1.08rem, 1.45vw, 1.3rem)` / body 16.5 px / caption 13 px. Stats use weight 500, width 104%, tracking −0.045 em; numerals are tabular. The charter statement in the CTA band is weight 500 at `clamp(1.55rem, 2.9vw, 2.55rem)`, tracking −0.03 em. No second typeface.

**Shape language:** square corners on imagery and sections; 2 px radius on buttons and inputs only; zero drop shadows; 1 px rules; 2–3 px orange bars as section markers.

### 4.3 Signature elements
1. Full-bleed **four-photo hero wall** (client sketch concept, rounds 15–16) — four equal tall portrait photographs (native 2:3 stock, Pexels License: `hero-tall-scaffold-1/2.jpg`, `hero-tall-crane-1/2.jpg`, 1000×1500 with 480w/800w srcset variants) edge to edge across the screen below the fixed navbar, with one larger uniform gap between every photo (`clamp(8px, 1.4vw, 22px)`) and a white frame on the left, right and bottom (`clamp(28px, 4vw, 56px)`; 56 px at 1440): photos 1–2 scaffolding → Services › Scaffolding, photos 3–4 cranes → Services › Cranes. The only overlay is the H1's two visible words, each stacked on two lines — **Metal / Scaffolding** centred on the left half and **Crane / Dealer** on the right half, white weight 800 (`clamp(2.4rem, 6.6vw, 7rem)`) with heavy multi-layer drop shadows (no glow); "Professional " and " Sale & Rental and " remain in the DOM as sr-only spans so the client-specified sentence is intact. Hovering any photo pops it up gently (scale 1.03, brightness lift, deep two-layer shadow, `z-index: 4`, 450 ms strong ease-out, hover-gated, reduced-motion safe); pressing drops it to 0.995; the words ignore pointers so hover passes through. Followed by a four-stat proof strip and the **Our Services** section as the second content section on the page. Designed from the top-50 hero research, the Emil Kowalski taste pass and the client's own sketch (`docs/HERO-RESEARCH.md` §5–7).
2. **Interactive top navigation bar** — Home, About, Services (dropdown), Projects, Contact + Request a quote; slides up out of view slowly after 30 px of downward scroll and returns on scroll-up/top. Mobile: brand + hamburger + full-screen menu with Services sub-links.
3. **Client logo wall** — eight contractor/developer logos in a uniform 4×2 borderless grid, full colour and optically balanced; followed by **Our Partners** — two editorial columns with **Wolffkran first and given more weight** (wider column, larger logo and heading, 2px orange top rule) and SCAFOM-RUX second.
4. Hover/focus-driven **services index** (editorial list on the left, photograph on the right; on mobile each row carries its own thumbnail).
5. Filterable **project gallery** in a masonry with a native `<dialog>` lightbox, the **Services tab sidebar** (vertical on desktop, horizontal row on mobile) with **Cranes sub-tabs** (Crane sales & rental | Cranes on sale with the two Liebherr listings), the full **Terms & Conditions as HTML** with linked contents + PDF download, and the **charter statement** set in Archivo in the CTA band on every page.
6. **Featured Projects**: two landmark builds — Kai Tak Sports Park (orange box flush to the left screen edge) and City of Dreams, Macau (mirrored, flush to the right edge). Each is a single bright-orange box with a plain `box-shadow`, no frame on its outer side (the photo runs edge-to-edge there) and the caption inset on the frame side; the description and "What we provided" list sit opposite. Each box slides in from its own side when the project enters the lower quarter of the screen. On mobile both become framed cards inside the container.
7. **Why Proficiency** as an editorial spread: its section title uses the standard h2 scale (matching the other section headings), with a hairline ledger of three numbered principles and proof-stat figures (`2004`, `24 hr` / `1 day`, `SCAFOM-RUX` / `Wolffkran`) opposite a tall Wolffkran/Parisian Macao photo plate — 6/6 split at ≥981 px, full-width 16:10 film crop on tablets, 4:5 portrait on phones.
8. **Section load-in**: every section's content blocks rise and fade in once when their top crosses the line 3/4 down the viewport — 1.2 s ease, no delay (stat counters use the same line; very tall blocks fade only so anchor links land accurately).
9. Charcoal footer with full contact details and legal links.

---

## 5. What was deliberately left out

- Carousels/sliders (slow, poor usability, ignored).
- Testimonials — none exist in the source material, and inventing them would violate the credibility principle.
- Newsletter sign-up — the business runs on direct enquiries; an empty signup would add clutter without value.
- Chat widgets, cookie banners (no tracking cookies are set), and third-party trackers.
- Stock imagery, emoji, icon libraries, and decorative animation.
- Tinted/grey section bands and a second display serif — both tried in the first build and removed after client review in favour of a single white background and the single Archivo family.
- Sticky headers or sticky section panels — removed at client review; nothing on the site uses `position: sticky` now.

---

## 6. Sources

**Premium design**
- ogblocks — *How to Make Your Website Look Premium on a Tight Budget*: https://ogblocks.dev/blog/how-to-make-your-website-look-premium
- Webwavers — *What makes a website look expensive and why it matters for your brand*: https://www.webwavers.de/en/blog/premium-website-design-elements
- Kaeon Studios — *What Makes a Website Feel Premium: 9 Design Principles*: https://www.kaeonstudios.com/blog/premium-website-design-principles

**AI-generated design tells**
- Paralect — *Signs of AI slop in design* (21 patterns): https://www.paralect.com/blog/signs-of-ai-slop-in-design
- Paralect — *Signs of AI slop in writing*: https://www.paralect.com/blog/signs-of-ai-slop-in-writing

**Credibility, content & forms**
- Nielsen Norman Group — *Trustworthiness in Web Design: 4 Credibility Factors*: https://www.nngroup.com/articles/trustworthy-design/
- Nielsen Norman Group — *Trust or Bust: Communicating Trustworthiness in Web Design*: https://www.nngroup.com/articles/communicating-trustworthiness/
- Nielsen Norman Group — *Visual Hierarchy in UX: Definition*: https://www.nngroup.com/articles/visual-hierarchy-ux-definition/
- Studio Mesa — *Small Business Website Features Checklist*: https://studiomesa.co/articles/small-business-website-features-checklist/
- Baymard Institute — *Form Design: 6 Best Practices*: https://baymard.com/blog/form-design
- Baymard Institute — *Checkout UX 2026: pitfalls and best practices*: https://baymard.com/research-articles/current-state-of-checkout-ux
- Baymard Institute — *8 Recommendations for Creating Effective Input Fields*: https://baymard.com/blog/input-fields
- Fomr — *Form UX best practices: what the research actually says*: https://fomr.io/blog/form-ux-best-practices

**Motion & accessibility**
- web.dev — *prefers-reduced-motion: Sometimes less movement is more*: https://web.dev/articles/prefers-reduced-motion
- Smashing Magazine — *Respecting Users' Motion Preferences*: https://www.smashingmagazine.com/2021/10/respecting-users-motion-preferences/
- Chrome for Developers — *Motion* guidance (WCAG 2.2.2 pause control): https://developer.chrome.com/docs/modern-web-guidance/guides/ui-behaviors/motion
- Connecticut Office of Accessibility — *Top 10 website accessibility tasks (WCAG 2.1 AA)*: https://portal.ct.gov/accessibility/knowledge-base/articles/test-your-site/top-10-website-accessibility-tasks
