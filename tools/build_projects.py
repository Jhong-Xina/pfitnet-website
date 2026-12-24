#!/usr/bin/env python3
"""Build the Projects gallery from per-project photo folders.

Upload photos to assets/img/projects/<project-folder>/ (one folder per
project, any number of photos) and run:

    python3 tools/build_projects.py

The script scans every folder under assets/img/projects/, reads each photo's
width and height, and rewrites the gallery markup between the
<!-- PROJECTS:START --> / <!-- PROJECTS:END --> markers in projects.html,
the CollectionPage ImageObject list in its JSON-LD block, and the photo count
in the page-head meta.

Folder rules
------------
- One folder per project. The folder name is the URL anchor (use lowercase
  hyphenated words, e.g. kai-tak-sports-park).
- Optional title.txt inside a folder sets the visible project name (first
  non-empty line). Without it the folder name is title-cased.
- Optional order.txt at assets/img/projects/ lists folder names in display
  order, one per line. Folders missing from it are appended alphabetically.
- Photos: .jpg .jpeg .png .webp .gif (sorted naturally by filename; prefix
  with 01-, 02- to control order). Files starting with "." or "_" are ignored.
- No captions or other words are written around photos; the project name is
  the only visible label (generated alt/aria text stays for accessibility).

Netlify runs this automatically before publishing (netlify.toml [build]):
pushing new photos into a project folder is enough to update the live page.
"""
import html
import json
import os
import re
import struct
import sys
from urllib.parse import quote

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
PROJECTS_DIR = os.path.join(ROOT, "assets", "img", "projects")
PAGE_PATH = os.path.join(ROOT, "projects.html")
REL_BASE = "assets/img/projects"
SITE_BASE = "https://www.pfitnet.com/"

START_MARK = "<!-- PROJECTS:START -->"
END_MARK = "<!-- PROJECTS:END -->"

PHOTO_EXTS = {".jpg", ".jpeg", ".png", ".webp", ".gif"}
SMALL_WORDS = {"a", "an", "and", "as", "at", "by", "for", "in", "of", "on", "or", "the", "to", "with"}
ACRONYMS = {"ai": "AI", "clp": "CLP", "crbc": "CRBC", "hk": "HK", "mtr": "MTR", "tmclk": "TMCLK"}


# ---------------------------------------------------------------------------
# Image dimensions (stdlib only, no Pillow required on the build host)
# ---------------------------------------------------------------------------
def _jpeg_size(f):
    f.seek(2)
    while True:
        b = f.read(1)
        if not b:
            break
        if b != b"\xff":
            continue
        marker = f.read(1)
        while marker == b"\xff":
            marker = f.read(1)
        if not marker:
            break
        m = marker[0]
        if m in (0xD8, 0xD9) or 0xD0 <= m <= 0xD7:
            continue
        if m == 0xDA:  # start of scan: image dimensions come before this
            break
        length_bytes = f.read(2)
        if len(length_bytes) < 2:
            break
        length = int.from_bytes(length_bytes, "big")
        if length < 2:
            break
        if m in (0xC0, 0xC1, 0xC2, 0xC3, 0xC5, 0xC6, 0xC7, 0xC9, 0xCA, 0xCB, 0xCD, 0xCE, 0xCF):
            data = f.read(5)
            if len(data) < 5:
                break
            h = int.from_bytes(data[1:3], "big")
            w = int.from_bytes(data[3:5], "big")
            return w, h
        f.seek(length - 2, 1)
    raise ValueError("could not read JPEG dimensions")


def _png_size(f):
    data = f.read(24)
    if len(data) < 24 or data[:8] != b"\x89PNG\r\n\x1a\n":
        raise ValueError("not a PNG")
    w, h = struct.unpack(">II", data[16:24])
    return w, h


def _gif_size(f):
    data = f.read(10)
    if len(data) < 10 or data[:6] not in (b"GIF87a", b"GIF89a"):
        raise ValueError("not a GIF")
    w, h = struct.unpack("<HH", data[6:10])
    return w, h


def _webp_size(f):
    header = f.read(12)
    if len(header) < 12 or header[:4] != b"RIFF" or header[8:12] != b"WEBP":
        raise ValueError("not a WebP")
    while True:
        chunk = f.read(8)
        if len(chunk) < 8:
            break
        fourcc = chunk[:4]
        size = struct.unpack("<I", chunk[4:])[0]
        if fourcc == b"VP8X":
            data = f.read(size)
            if len(data) < 10:
                break
            w = 1 + int.from_bytes(data[4:7], "little")
            h = 1 + int.from_bytes(data[7:10], "little")
            return w, h
        if fourcc == b"VP8 ":
            data = f.read(size)
            if len(data) < 10:
                break
            w = struct.unpack("<H", data[6:8])[0] & 0x3FFF
            h = struct.unpack("<H", data[8:10])[0] & 0x3FFF
            return w, h
        if fourcc == b"VP8L":
            data = f.read(size)
            if len(data) < 5:
                break
            bits = int.from_bytes(data[1:5], "little")
            w = 1 + (bits & 0x3FFF)
            h = 1 + ((bits >> 14) & 0x3FFF)
            return w, h
        f.seek(size + (size & 1), 1)
    raise ValueError("could not read WebP dimensions")


def image_size(path):
    ext = os.path.splitext(path)[1].lower()
    with open(path, "rb") as f:
        if ext in (".jpg", ".jpeg"):
            return _jpeg_size(f)
        if ext == ".png":
            return _png_size(f)
        if ext == ".gif":
            return _gif_size(f)
        if ext == ".webp":
            return _webp_size(f)
    raise ValueError("unsupported image type")


# ---------------------------------------------------------------------------
# Scanning helpers
# ---------------------------------------------------------------------------
def natural_key(name):
    parts = re.split(r"(\d+)", name.casefold())
    return [(0, int(p)) if p.isdigit() else (1, p) for p in parts if p != ""]


def prettify_slug(slug):
    words = [w for w in re.split(r"[-_\s]+", slug.strip()) if w]
    out = []
    for i, word in enumerate(words):
        low = word.lower()
        if low in ACRONYMS:
            out.append(ACRONYMS[low])
        elif i > 0 and low in SMALL_WORDS:
            out.append(low)
        else:
            out.append(low[:1].upper() + low[1:])
    return " ".join(out) or slug


def read_title(folder_path, slug):
    title_path = os.path.join(folder_path, "title.txt")
    if os.path.isfile(title_path):
        with open(title_path, encoding="utf-8") as f:
            for line in f:
                line = line.strip()
                if line:
                    return line
    return prettify_slug(slug)


def read_order():
    order_path = os.path.join(PROJECTS_DIR, "order.txt")
    order = []
    if os.path.isfile(order_path):
        with open(order_path, encoding="utf-8") as f:
            for line in f:
                line = line.strip()
                if line and not line.startswith("#") and line not in order:
                    order.append(line)
    return order


def scan_projects():
    if not os.path.isdir(PROJECTS_DIR):
        raise SystemExit(f"projects folder not found: {PROJECTS_DIR}")
    folders = []
    for name in os.listdir(PROJECTS_DIR):
        if name.startswith(".") or name.startswith("_"):
            continue
        path = os.path.join(PROJECTS_DIR, name)
        if os.path.isdir(path):
            folders.append(name)

    order = read_order()
    listed = [f for f in order if f in folders]
    missing = [f for f in order if f not in folders]
    for slug in missing:
        print(f"note: order.txt mentions '{slug}', but that folder does not exist", file=sys.stderr)
    extra = sorted((f for f in folders if f not in listed), key=natural_key)
    ordered = listed + extra

    projects = []
    for slug in ordered:
        folder_path = os.path.join(PROJECTS_DIR, slug)
        photos = []
        for filename in sorted(os.listdir(folder_path), key=natural_key):
            if filename.startswith(".") or filename.startswith("_"):
                continue
            if os.path.splitext(filename)[1].lower() not in PHOTO_EXTS:
                continue
            full_path = os.path.join(folder_path, filename)
            if not os.path.isfile(full_path):
                continue
            try:
                width, height = image_size(full_path)
            except Exception as exc:
                raise SystemExit(f"error: cannot read image dimensions for {full_path}: {exc}")
            if width <= 0 or height <= 0:
                raise SystemExit(f"error: invalid image dimensions for {full_path}: {width}x{height}")
            photos.append({
                "file": filename,
                "rel": f"{REL_BASE}/{slug}/{filename}",
                "width": width,
                "height": height,
            })
        if not photos:
            print(f"note: skipping '{slug}' (no photos)", file=sys.stderr)
            continue
        projects.append({
            "slug": slug,
            "title": read_title(folder_path, slug),
            "photos": photos,
        })
    if not projects:
        raise SystemExit("no project photos found under assets/img/projects/")
    return projects


# ---------------------------------------------------------------------------
# Output builders
# ---------------------------------------------------------------------------
def quote_rel(rel):
    return quote(rel, safe="/")


def build_gallery_html(projects):
    lines = []
    for project in projects:
        slug = html.escape(project["slug"], quote=True)
        title = html.escape(project["title"], quote=True)
        lines.append(f'        <article class="project-group" id="{slug}" aria-labelledby="project-{slug}-title">')
        lines.append(f'          <h3 class="project-group__title" id="project-{slug}-title">{title}</h3>')
        lines.append('          <div class="project-group__photos">')
        for index, photo in enumerate(project["photos"], 1):
            src = html.escape(quote_rel(photo["rel"]), quote=True)
            label = html.escape(f'{project["title"]} — photograph {index}', quote=True)
            lines.append('            <figure class="g-item">')
            lines.append(
                f'              <button class="g-item__btn" type="button" data-full="{src}" '
                f'aria-label="View larger: {label}">'
            )
            lines.append(
                f'                <img src="{src}" alt="{label}" width="{photo["width"]}" '
                f'height="{photo["height"]}" loading="lazy" decoding="async">'
            )
            lines.append('              </button>')
            lines.append('            </figure>')
        lines.append('          </div>')
        lines.append('        </article>')
    return "\n".join(lines)


def build_item_list(projects):
    items = []
    position = 0
    for project in projects:
        title = project["title"]
        for index, photo in enumerate(project["photos"], 1):
            position += 1
            name = f"{title} — photograph {index}"
            items.append({
                "@type": "ListItem",
                "position": position,
                "item": {
                    "@type": "ImageObject",
                    "@id": f"{SITE_BASE}projects.html#img-{project['slug']}-{index}",
                    "contentUrl": SITE_BASE + quote_rel(photo["rel"]),
                    "name": name,
                    "description": f"{name} from the Proficiency (HK) Limited project gallery.",
                    "width": photo["width"],
                    "height": photo["height"],
                    "creator": {"@id": f"{SITE_BASE}#organization"},
                    "creditText": "Proficiency (HK) Limited",
                    "copyrightNotice": "© Proficiency (HK) Limited",
                },
            })
    return {
        "@type": "ItemList",
        "@id": f"{SITE_BASE}projects.html#gallery",
        "name": "Scaffolding and crane project gallery",
        "numberOfItems": len(items),
        "itemListOrder": "https://schema.org/ItemListOrderAscending",
        "itemListElement": items,
    }


def update_page(page_html, projects):
    if page_html.count(START_MARK) != 1 or page_html.count(END_MARK) != 1:
        raise SystemExit(f"projects.html must contain exactly one {START_MARK} and one {END_MARK}")
    gallery_html = build_gallery_html(projects)
    pattern = re.compile(re.escape(START_MARK) + r".*?" + re.escape(END_MARK), re.S)
    replacement = f"{START_MARK}\n{gallery_html}\n        {END_MARK}"
    page_html, count = pattern.subn(lambda m: replacement, page_html, count=1)
    if count != 1:
        raise SystemExit("could not replace the gallery block in projects.html")

    total_photos = sum(len(p["photos"]) for p in projects)
    page_html, count = re.subn(
        r'(<strong data-gallery-photo-count>)\d+(</strong>)',
        lambda m: f"{m.group(1)}{total_photos}{m.group(2)}",
        page_html,
        count=1,
    )
    if count != 1:
        raise SystemExit("photo count marker <strong data-gallery-photo-count> not found in projects.html")

    ld_pattern = re.compile(r'(<script type="application/ld\+json">)(.*?)(</script>)', re.S)
    match = ld_pattern.search(page_html)
    if not match:
        raise SystemExit("JSON-LD block not found in projects.html")
    data = json.loads(match.group(2))
    collection = next((n for n in data.get("@graph", []) if n.get("@type") == "CollectionPage"), None)
    if not collection:
        raise SystemExit("CollectionPage node not found in projects.html JSON-LD")
    collection["mainEntity"] = build_item_list(projects)
    new_ld = json.dumps(data, ensure_ascii=False, indent=2)
    page_html = page_html[:match.start(2)] + "\n" + new_ld + "\n  " + page_html[match.end(2):]
    return page_html


def main():
    projects = scan_projects()
    with open(PAGE_PATH, encoding="utf-8") as f:
        page_html = f.read()
    new_html = update_page(page_html, projects)
    if new_html != page_html:
        with open(PAGE_PATH, "w", encoding="utf-8") as f:
            f.write(new_html)
    total_photos = sum(len(p["photos"]) for p in projects)
    print(f"projects gallery: {len(projects)} projects, {total_photos} photos -> projects.html")


if __name__ == "__main__":
    main()
