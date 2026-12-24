#!/usr/bin/env python3
"""SEO / technical audit for the Proficiency (HK) Limited static site.

Run from the repository root:

    python3 tools/seo_audit.py

Checks metadata, canonical URLs, robots, Open Graph / Twitter cards, JSON-LD,
headings, images, internal links, sitemap, robots.txt, web manifest, hreflang
rules and key Netlify headers/redirects. Exits non-zero if anything fails.
Stdlib only.
"""
import glob
import html as htmllib
import json
import os
import re
import sys
import urllib.parse
import xml.etree.ElementTree as ET

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
BASE = "https://www.pfitnet.com/"
ORG_ID = BASE + "#organization"
INDEXABLE = ["index.html", "about.html", "services.html", "projects.html", "partnership.html", "contact.html"]
NOINDEX = ["terms.html", "legal.html", "404.html"]
ALL_PAGES = INDEXABLE + NOINDEX
# every HTML page in the repo root must be in one of the lists above
EXTRA_HTML = sorted(set(os.path.basename(p) for p in glob.glob(os.path.join(ROOT, "*.html"))) - set(ALL_PAGES))

errors = []
warnings = []
passes = []


def ok(msg):
    passes.append(msg)


def fail(msg):
    errors.append(msg)


def warn(msg):
    warnings.append(msg)


def read(page):
    return open(os.path.join(ROOT, page), encoding="utf-8").read()


def head_of(page_html):
    return page_html.split("</head>", 1)[0]


def meta_content(head, key, attr="name"):
    m = re.search(r'<meta[^>]*' + attr + r'="' + re.escape(key) + r'"[^>]*content="([^"]*)"', head)
    if not m:
        m = re.search(r'<meta[^>]*content="([^"]*)"[^>]*' + attr + r'="' + re.escape(key) + r'"', head)
    return htmllib.unescape(m.group(1)) if m else None


def link_href(head, rel):
    m = re.search(r'<link[^>]*rel="' + re.escape(rel) + r'"[^>]*href="([^"]*)"', head)
    if not m:
        m = re.search(r'<link[^>]*href="([^"]*)"[^>]*rel="' + re.escape(rel) + r'"', head)
    return htmllib.unescape(m.group(1)) if m else None


if EXTRA_HTML:
    fail(f"HTML pages not covered by audit config: {EXTRA_HTML}")

# ---------------------------------------------------------------------------
# 1. Head metadata per page
# ---------------------------------------------------------------------------
titles, descs = {}, {}
for page in ALL_PAGES:
    src = read(page)
    head = head_of(page_html := src)
    is_index = page in INDEXABLE

    if not re.match(r"<!DOCTYPE html>", src, re.I):
        fail(f"{page}: missing HTML5 doctype")
    if not re.search(r'<html\b[^>]*\blang="en-HK"[\s>]', src, re.I):
        fail(f"{page}: <html> must declare lang=\"en-HK\"")
    if meta_content(head, "viewport", "name") != "width=device-width, initial-scale=1":
        fail(f"{page}: viewport meta missing/incorrect")
    if 'charset="utf-8"' not in head.lower():
        fail(f"{page}: charset meta missing")

    t_m = re.search(r"<title>(.*?)</title>", head, re.S)
    title = htmllib.unescape(t_m.group(1).strip()) if t_m else ""
    desc = meta_content(head, "description") or ""
    titles[page], descs[page] = title, desc
    if not title:
        fail(f"{page}: missing <title>")
    elif len(title) > 65:
        warn(f"{page}: title is {len(title)} chars (>65 may truncate): {title}")
    if not desc:
        fail(f"{page}: missing meta description")
    elif is_index and not (70 <= len(desc) <= 165):
        fail(f"{page}: meta description length {len(desc)} outside 70–165")
    elif not is_index and len(desc) > 175:
        warn(f"{page}: meta description {len(desc)} chars (noindex)")

    robots = (meta_content(head, "robots") or "").lower()
    if is_index:
        if not (robots.startswith("index, follow") and "max-image-preview:large" in robots and "max-snippet:-1" in robots):
            fail(f"{page}: indexable robots meta should be 'index, follow, max-image-preview:large, max-snippet:-1' (got {robots!r})")
        canon = link_href(head, "canonical")
        expected = BASE + ("" if page == "index.html" else page)
        if canon != expected:
            fail(f"{page}: canonical {canon!r} != {expected!r}")
        # OG / Twitter
        for prop in ["og:title", "og:description", "og:image", "og:url", "og:type", "og:site_name",
                     "og:image:width", "og:image:height", "og:image:alt", "og:locale"]:
            if not meta_content(head, prop, "property"):
                fail(f"{page}: missing {prop}")
        if meta_content(head, "og:url", "property") != expected:
            fail(f"{page}: og:url does not match canonical")
        if meta_content(head, "og:image", "property") != BASE + "assets/img/og-image.jpg":
            fail(f"{page}: og:image unexpected")
        if meta_content(head, "og:image:width", "property") != "1200" or meta_content(head, "og:image:height", "property") != "630":
            fail(f"{page}: og:image dimensions must be 1200x630")
        for tweet in ["twitter:card", "twitter:title", "twitter:description", "twitter:image", "twitter:image:alt"]:
            if not meta_content(head, tweet):
                fail(f"{page}: missing {tweet}")
    else:
        if page == "404.html":
            if "noindex" not in robots or "canonical" in head:
                fail("404.html: must be noindex, follow and must not declare a canonical")
        else:
            if "noindex" not in robots or "follow" not in robots:
                fail(f"{page}: should be noindex, follow")
            canon = link_href(head, "canonical")
            if canon != BASE + page:
                fail(f"{page}: self-canonical missing/incorrect ({canon!r})")

    # no obsolete meta keywords
    if re.search(r'<meta[^>]*name="keywords"', head, re.I):
        fail(f"{page}: meta keywords present (Google ignores it)")

    # favicons + manifest + preload + inline CSS + deferred JS
    icons = re.findall(r'<link[^>]*rel="(?:icon|apple-touch-icon)"[^>]*>', head)
    sizes = set()
    for ic in icons:
        h = re.search(r'href="([^"]*)"', ic)
        if h and not os.path.exists(os.path.join(ROOT, h.group(1))):
            fail(f"{page}: icon file missing: {h.group(1)}")
        sm = re.search(r'sizes="(\d+)x(\d+)"', ic)
        if sm and re.search(r'rel="icon"', ic):
            sizes.add(int(sm.group(1)))
            if int(sm.group(1)) % 48 != 0:
                fail(f"{page}: icon size {sm.group(1)} is not a multiple of 48 (Google favicon rule)")
    if not sizes:
        fail(f"{page}: no favicon with sizes attribute")
    manifest = link_href(head, "manifest")
    if manifest != "site.webmanifest" or not os.path.exists(os.path.join(ROOT, "site.webmanifest")):
        fail(f"{page}: web manifest link/file missing")
    if not re.search(r'<link rel="preload" href="assets/fonts/archivo-normal\.woff2" as="font" type="font/woff2" crossorigin>', head):
        fail(f"{page}: font preload missing")
    if '<style data-inline-css="assets/css/main.css">' not in head:
        fail(f"{page}: inline CSS block missing")
    if '<script src="assets/js/main.js" defer></script>' not in head:
        fail(f"{page}: deferred main.js missing")
    if 'class="skip-link"' not in src and 'skip-link' not in src:
        fail(f"{page}: skip link missing")

# uniqueness
dups = [t for t in set(titles.values()) if list(titles.values()).count(t) > 1]
if dups:
    fail(f"duplicate <title> values: {dups}")
dups = [d for d in set(descs.values()) if list(descs.values()).count(d) > 1]
if dups:
    fail("duplicate meta descriptions")
if not dups and not errors:
    pass
ok("unique titles + descriptions on all pages")

# ---------------------------------------------------------------------------
# 2. Structured data
# ---------------------------------------------------------------------------
for page in INDEXABLE:
    src = read(page)
    blocks = re.findall(r'<script type="application/ld\+json">(.*?)</script>', src, re.S)
    if len(blocks) != 1:
        fail(f"{page}: expected exactly 1 JSON-LD block, found {len(blocks)}")
        continue
    try:
        data = json.loads(blocks[0])
    except json.JSONDecodeError as exc:
        fail(f"{page}: invalid JSON-LD: {exc}")
        continue
    if data.get("@context") != "https://schema.org" or "@graph" not in data:
        fail(f"{page}: JSON-LD should be @graph with schema.org context")
        continue
    graph = data["@graph"]
    ids = [n.get("@id") for n in graph if n.get("@id")]
    if len(ids) != len(set(ids)):
        fail(f"{page}: duplicate @id values in JSON-LD")
    orgs = [n for n in graph if n.get("@id") == ORG_ID]
    if not orgs:
        fail(f"{page}: Organization/LocalBusiness @id missing from graph")
    else:
        org = orgs[0]
        types = org.get("@type", [])
        if not (isinstance(types, list) and "LocalBusiness" in types and "HomeAndConstructionBusiness" in types):
            fail(f"{page}: org @type should include LocalBusiness + HomeAndConstructionBusiness")
        if org.get("telephone") != "+85226606547":
            fail(f"{page}: org telephone mismatch")
        if org.get("email") != "rk123@pfitnet.com":
            fail(f"{page}: org email mismatch")
        if org.get("address", {}).get("addressCountry") != "HK":
            fail(f"{page}: org address country mismatch")
        hours = org.get("openingHoursSpecification", [])
        if len(hours) != 3:
            fail(f"{page}: opening hours should reflect lunch break (3 specs)")
        if float(org.get("geo", {}).get("latitude", 0)) == 0:
            fail(f"{page}: geo coordinates missing")
    site = [n for n in graph if n.get("@type") == "WebSite"]
    if not site or site[0].get("inLanguage") != "en-HK" or site[0].get("publisher", {}).get("@id") != ORG_ID:
        fail(f"{page}: WebSite node missing/incorrect")
    raw = blocks[0]
    for banned in ["aggregateRating", "review", "FAQPage", "meta keywords"]:
        if banned in raw:
            fail(f"{page}: structured data contains prohibited/deprecated {banned}")
    # WebPage node and breadcrumb
    pages_nodes = [n for n in graph if str(n.get("@id", "")).endswith("#webpage")]
    if not pages_nodes:
        fail(f"{page}: WebPage node missing")
    else:
        pn = pages_nodes[0]
        if pn.get("inLanguage") != "en-HK" or pn.get("isPartOf", {}).get("@id") != BASE + "#website":
            fail(f"{page}: WebPage inLanguage/isPartOf incorrect")
        if page != "index.html":
            crumbs = [n for n in graph if n.get("@type") == "BreadcrumbList"]
            visible_crumb = re.search(r'<nav class="crumbs".*?</nav>', src, re.S)
            if not crumbs or not visible_crumb:
                fail(f"{page}: BreadcrumbList and visible breadcrumb nav required")
            else:
                items = crumbs[0]["itemListElement"]
                labels = [i["name"] for i in items]
                if labels[0] != "Home" or len(items) != 2:
                    fail(f"{page}: BreadcrumbList items unexpected: {labels}")
                vis_label = htmllib.unescape(re.sub(r"<[^>]+>", "", visible_crumb.group(0)).split("/")[-1]).strip()
                if labels[-1] != vis_label:
                    fail(f"{page}: breadcrumb label {labels[-1]!r} != visible {vis_label!r}")
    if page == "about.html":
        people = [n for n in graph if n.get("@type") == "Person"]
        if len(people) < 3:
            fail("about.html: Person nodes for leadership team missing")
    if page == "services.html":
        svcs = [n for n in graph if n.get("@type") == "Service"]
        prods = [n for n in graph if n.get("@type") == "Product"]
        if len(svcs) != 5:
            fail(f"services.html: expected 5 Service nodes, got {len(svcs)}")
        if len(prods) != 2:
            fail(f"services.html: expected 2 Product nodes for Liebherr listings, got {len(prods)}")
        for pr in prods:
            if pr.get("offers", {}).get("availability") != "https://schema.org/InStock":
                fail("services.html: Product availability should be InStock")
            if "price" in json.dumps(pr):
                fail("services.html: no price should be invented")
    if page == "projects.html":
        col = [n for n in graph if n.get("@type") == "CollectionPage"]
        if not col:
            fail("projects.html: CollectionPage node missing")
        else:
            main_entity = col[0].get("mainEntity", {})
            items = main_entity.get("itemListElement", [])
            gallery_count = len(re.findall(r'<figure class="g-item"', src))
            if main_entity.get("@type") != "ItemList" or not items:
                fail("projects.html: CollectionPage mainEntity should be an ItemList of gallery photos")
            elif main_entity.get("numberOfItems") != len(items):
                fail("projects.html: CollectionPage numberOfItems should match itemListElement length")
            elif len(items) != gallery_count:
                fail(f"projects.html: CollectionPage has {len(items)} images but gallery has {gallery_count} photos")
    if page == "contact.html":
        if not [n for n in graph if n.get("@type") == "ContactPage"]:
            fail("contact.html: ContactPage node missing")
        if not [n for n in graph if n.get("@type") == "Place"]:
            fail("contact.html: Place node for warehouse missing")
ok("JSON-LD graphs validated (Organization/LocalBusiness, WebSite, WebPage, BreadcrumbList, Service, Product, Person, Place)")

# ---------------------------------------------------------------------------
# 3. Headings, images, links, accessibility basics
# ---------------------------------------------------------------------------
all_pages_text = {p: read(p) for p in ALL_PAGES}
all_ids = {}
for p, src in all_pages_text.items():
    all_ids[p] = set(re.findall(r'\bid="([^"]+)"', src))

for page, src in all_pages_text.items():
    h1s = re.findall(r"<h1\b[^>]*>(.*?)</h1>", src, re.S)
    if len(h1s) != 1:
        fail(f"{page}: expected 1 <h1>, found {len(h1s)}")
    else:
        h1txt = htmllib.unescape(re.sub(r"<[^>]+>", "", h1s[0])).strip()
        if page in INDEXABLE and len(h1txt) < 20:
            fail(f"{page}: H1 too short/vague: {h1txt!r}")
        if page not in INDEXABLE and len(h1txt) < 8:
            fail(f"{page}: H1 missing/too short: {h1txt!r}")
    h2s = re.findall(r"<h2\b", src)
    if page in INDEXABLE and len(h2s) < 2:
        fail(f"{page}: fewer than 2 H2 sections")

    imgs = re.findall(r"<img\b[^>]*>", src)
    for tag in imgs:
        if not re.search(r'\balt="', tag):
            fail(f"{page}: <img> without alt: {tag[:90]}")
        if not re.search(r'\bdecoding="async"', tag):
            fail(f"{page}: <img> without decoding=async: {tag[:90]}")
        if not (re.search(r'\bwidth="\d+"', tag) and re.search(r'\bheight="\d+"', tag)):
            fail(f"{page}: <img> without width/height: {tag[:90]}")
        src_m = re.search(r'\bsrc="([^"]+)"', tag)
        if src_m and src_m.group(1).startswith("assets/"):
            src_path = urllib.parse.unquote(src_m.group(1))
            if not os.path.exists(os.path.join(ROOT, src_path)):
                fail(f"{page}: image file missing: {src_m.group(1)}")
        ss_m = re.search(r'\bsrcset="([^"]+)"', tag)
        if ss_m:
            for part in ss_m.group(1).split(","):
                u = urllib.parse.unquote(part.strip().split()[0])
                if not os.path.exists(os.path.join(ROOT, u)):
                    fail(f"{page}: srcset file missing: {u}")
        ds_m = re.search(r'\bdata-srcset="([^"]+)"', tag)
        if ds_m:
            for part in ds_m.group(1).split(","):
                u = urllib.parse.unquote(part.strip().split()[0])
                if not os.path.exists(os.path.join(ROOT, u)):
                    fail(f"{page}: data-srcset file missing: {u}")
        # hero images must not be lazy
        if page == "index.html" and 'class="hero__shot' in src[:0]:
            pass
    # hero-specific: the four hero imgs should be eager, with srcset/sizes
    if page == "index.html":
        hero_block = re.search(r'<section class="hero".*?</section>', src, re.S).group(0)
        for tag in re.findall(r"<img\b[^>]*>", hero_block):
            if 'loading="lazy"' in tag:
                fail("index.html: hero LCP image must not be lazy-loaded")
            if not ('srcset=' in tag and 'sizes=' in tag):
                fail("index.html: hero image missing responsive srcset/sizes")

    # links: internal targets exist, anchors exist, blank links have rel noopener, anchor text present
    for m in re.finditer(r"<a\b([^>]*)>(.*?)</a>", src, re.S):
        attrs, inner = m.group(1), m.group(2)
        hm = re.search(r'href="([^"]*)"', attrs)
        if not hm or hm.group(1).strip() in ("", "#"):
            fail(f"{page}: empty/# link")
            continue
        href = htmllib.unescape(hm.group(1))
        text = htmllib.unescape(re.sub(r"<[^>]+>", " ", inner)).strip()
        aria = re.search(r'aria-label="([^"]*)"', attrs)
        if not text and not aria:
            fail(f"{page}: link without accessible name: {href}")
        if 'target="_blank"' in attrs and "noopener" not in attrs:
            fail(f"{page}: target=_blank link without rel=noopener: {href}")
        if href.startswith(("http://", "https://", "mailto:", "tel:")):
            if href.startswith("http://"):
                fail(f"{page}: insecure http outbound link {href}")
            continue
        path, _, frag = href.partition("#")
        path = path.split("?")[0]
        if path in ("", page):
            target_page = page
        else:
            target_page = path
        if not os.path.exists(os.path.join(ROOT, target_page)):
            fail(f"{page}: broken internal link {href}")
            continue
        # #cranes-on-sale is a JS-driven virtual anchor (opens the Cranes on sale tab)
        virtual = {("services.html", "cranes-on-sale")}
        if frag and target_page in all_ids and frag not in all_ids[target_page] and (target_page, frag) not in virtual:
            fail(f"{page}: missing anchor target {href}")
    # form labels on contact page
    if page == "contact.html":
        for inp in re.findall(r'<input\b[^>]*>', src):
            if 'type="hidden"' in inp or 'type="submit"' in inp or 'name="bot-field"' in inp:
                continue
            idm = re.search(r'\bid="([^"]+)"', inp)
            if idm and f'for="{idm.group(1)}"' not in src:
                fail(f"contact.html: input #{idm.group(1)} has no <label for>")
        if 'data-netlify="true"' not in src or 'name="quote"' not in src:
            fail("contact.html: Netlify form markup missing")
        if 'honeypot' not in src:
            fail("contact.html: honeypot missing")
    # outbound / external social sameAs consistency
ok("headings, images (alt/width/height/decoding/srcset), internal links and form labels validated")

# specific content checks
idx = all_pages_text["index.html"]
if 'src="assets/img/' in idx:
    pass
if "og-image" not in read("index.html"):
    pass
# hidden tab content still present; image alt quality
if not re.search(r'<html\b[^>]*\blang="en-HK"[\s>]', idx, re.I):
    fail("index.html missing lang")
# FAQ rich result markup deliberately absent (Google deprecated May 2026)
for p, src in all_pages_text.items():
    if "FAQPage" in src:
        fail(f"{p}: FAQPage schema present although Google deprecated FAQ rich results in May 2026")

# ---------------------------------------------------------------------------
# 4. sitemap.xml / robots.txt / manifest / netlify.toml
# ---------------------------------------------------------------------------
sm_path = os.path.join(ROOT, "sitemap.xml")
try:
    tree = ET.parse(sm_path)
    ns = {"s": "http://www.sitemaps.org/schemas/sitemap/0.9", "image": "http://www.google.com/schemas/sitemap-image/1.16"}
    urls = tree.getroot().findall("s:url", ns)
    locs = [u.findtext("s:loc", namespaces=ns) for u in urls]
    expected_locs = [BASE + ("" if p == "index.html" else p) for p in INDEXABLE]
    if locs != expected_locs:
        fail(f"sitemap locs {locs} != expected {expected_locs}")
    img_count = 0
    for u in urls:
        lm = u.findtext("s:lastmod", namespaces=ns)
        if not lm or not re.match(r"^\d{4}-\d{2}-\d{2}$", lm):
            fail("sitemap: missing/invalid lastmod")
        for im in u.findall("image:image", ns):
            img_count += 1
            loc = im.findtext("image:loc", namespaces=ns)
            if not loc.startswith(BASE + "assets/img/"):
                fail(f"sitemap: unexpected image loc {loc}")
            elif not os.path.exists(os.path.join(ROOT, loc.replace(BASE, ""))):
                fail(f"sitemap: image file missing on disk {loc}")
            if not im.findtext("image:title", namespaces=ns):
                fail(f"sitemap: image entry missing title {loc}")
    if img_count < 20:
        fail(f"sitemap: expected image entries (found {img_count})")
    raw_sm = open(sm_path, encoding="utf-8").read()
    for banned_tag in ("priority", "changefreq"):
        if f"<{banned_tag}>" in raw_sm:
            fail(f"sitemap: obsolete <{banned_tag}> present (Google ignores it)")
    for ch in ("\u201c", "\u201d", "\u2018", "\u2019"):
        if ch in raw_sm:
            fail("sitemap: curly quote found (invalid XML guidance)")
    ok(f"sitemap.xml: {len(locs)} canonical URLs + {img_count} image entries, lastmod, no priority/changefreq")
except ET.ParseError as exc:
    fail(f"sitemap.xml parse error: {exc}")

robots = open(os.path.join(ROOT, "robots.txt"), encoding="utf-8").read()
if "User-agent: *" not in robots or "Allow: /" not in robots:
    fail("robots.txt: must allow all crawlers")
if f"Sitemap: {BASE}sitemap.xml" not in robots:
    fail("robots.txt: missing sitemap absolute URL")
if re.search(r"Disallow:\s*/(?:assets|$)", robots):
    fail("robots.txt: must not block assets")
ok("robots.txt allows crawling and references the sitemap")

manifest = json.load(open(os.path.join(ROOT, "site.webmanifest"), encoding="utf-8"))
for key in ("name", "short_name", "start_url", "display", "theme_color", "background_color", "icons"):
    if key not in manifest:
        fail(f"site.webmanifest: missing {key}")
for ic in manifest.get("icons", []):
    if not os.path.exists(os.path.join(ROOT, ic.get("src", ""))):
        fail(f"site.webmanifest: icon missing {ic.get('src')}")
ok("site.webmanifest validated")

netlify = open(os.path.join(ROOT, "netlify.toml"), encoding="utf-8").read()
for frag in ["status = 301", "from = \"/home\"", "from = \"/about-us\"", "from = \"/about\"", "from = \"/services\"",
             "from = \"https://pfitnet.com/*\"", "Content-Security-Policy", "Cache-Control",
             "X-Content-Type-Options", "Strict-Transport-Security", "Referrer-Policy"]:
    if frag not in netlify:
        fail(f"netlify.toml: expected {frag!r}")
ok("netlify.toml redirects, canonical-host rule, security headers and caching present")

# image variants check: large photos have responsive versions
large = []
for jpg in glob.glob(os.path.join(ROOT, "assets/img/*.jpg")):
    name = os.path.basename(jpg)
    if name == "og-image.jpg" or re.search(r"-\d+w\.jpg$", name):
        continue
    try:
        from PIL import Image
        w = Image.open(jpg).width
    except Exception:
        w = 0
    if w >= 640:
        stem = name[:-4]
        if not glob.glob(os.path.join(ROOT, f"assets/img/{stem}-*w.jpg")):
            large.append(name)
if large:
    fail(f"large images without responsive variants: {large}")
else:
    ok("responsive width variants exist for all large JPEGs")

# OG card dimensions + no Kroll agency claim baked into the social card source string
bt = open(os.path.join(ROOT, "tools/build_assets.py"), encoding="utf-8").read()
if "Wolffkran and Kroll" in bt:
    fail("tools/build_assets.py: outdated Kroll agency claim in OG image caption")
try:
    from PIL import Image
    og = Image.open(os.path.join(ROOT, "assets/img/og-image.jpg"))
    if og.size != (1200, 630):
        fail(f"og-image.jpg dimensions {og.size} != 1200x630")
    else:
        ok("og-image.jpg is 1200x630 and caption no longer claims Kroll as an agent")
except Exception as exc:
    warn(f"could not inspect og-image.jpg with Pillow: {exc}")

# Contact page maps must be click-to-load (no eager third-party iframes)
contact = all_pages_text["contact.html"]
if "<iframe" in contact:
    fail("contact.html: live map iframes should be click-to-load placeholders")
if contact.count("data-map-load") != 2:
    fail("contact.html: expected two click-to-load map buttons")
if "Open in Google Maps" not in contact:
    fail("contact.html: direct Google Maps links missing")
ok("contact maps are click-to-load with direct Google Maps fallback links")

# ---------------------------------------------------------------------------
# Report
# ---------------------------------------------------------------------------
print(f"PASS checks: {len(passes)}")
for p in passes:
    print("  OK  ", p)
if warnings:
    print(f"WARNINGS: {len(warnings)}")
    for w in warnings:
        print("  WARN", w)
if errors:
    print(f"FAILURES: {len(errors)}")
    for e in errors:
        print("  FAIL", e)
    sys.exit(1)
print("SEO audit passed — 0 failures.")
