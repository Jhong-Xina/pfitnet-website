#!/usr/bin/env python3
"""Build optimised web assets for the Proficiency (HK) Ltd. website.

Source images are the originals captured from www.pfitnet.com (see docs/CONTENT-INVENTORY.md).
Run from the repository root: python3 tools/build_assets.py
Requires Pillow and a local copy of the captured images in ../pfitnet-research/images
"""
import os
from PIL import Image, ImageDraw, ImageFont, ImageFilter, ImageOps

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC = os.path.join(os.path.dirname(ROOT), "pfitnet-research", "images")
OUT = os.path.join(ROOT, "assets", "img")
LOGOS = os.path.join(OUT, "logos")
os.makedirs(LOGOS, exist_ok=True)

# source name -> (destination name, max width, jpeg quality)
PHOTOS = {
    "706ecc66d2c2.jpg": ("hero-city-of-dreams.jpg", 2000, 82),
    "a2d2f3241c31.jpg": ("kai-tak-aerial.jpg", 2000, 82),
    "0ab9464285d8.jpg": ("central-kowloon-bypass-gantry.jpg", 1400, 82),
    "0ab2771ae3e6.jpg": ("scaffolders-sky.jpg", 1200, 82),
    "0250dd8a3305.jpg": ("kai-tak-truss-jacking-tower.jpg", 1200, 82),
    "8152379ebd40.jpg": ("kai-tak-portal-gantry.jpg", 1400, 82),
    "3c13a25ae251.png": ("kai-tak-hanging-platform.jpg", 1200, 82),
    "499aba2b80e2.png": ("kai-tak-truss-c-scaffold.jpg", 1200, 82),
    "e540a4bfe7cd.jpg": ("city-of-dreams-kroll.jpg", 1400, 82),
    "686dcd43e5b9.jpg": ("city-of-dreams-cranes.jpg", 1400, 82),
    "e3b4ea3737dc.jpg": ("city-of-dreams-tall.jpg", 1200, 82),
    "d09e20092796.jpg": ("gantry-subcontractor.jpg", 1400, 82),
    "5a17dd4ff5aa.png": ("parisian-macau-wolffkran.jpg", 1000, 82),
    "2a6b771b610c.jpg": ("tmclk-north-venture-shaft.jpg", 1400, 82),
    "8e8d5de447a6.jpg": ("suspended-staircase.jpg", 1000, 82),
    "284dc6be5806.jpg": ("reproping.jpg", 1000, 82),
    "e18a4301b94c.jpg": ("tsing-yi-data-centre.jpg", 1300, 82),
    "788d0114ad07.png": ("mtr-tung-chung-noise-barrier.jpg", 1000, 82),
    "0d6b58647ea4.jpg": ("hanging-platform-service.jpg", 1000, 82),
    "fe8b1175fab7.jpg": ("team-safety-briefing.jpg", 760, 82),
    "5c30ee896f38.png": ("ai-lifting-hook.jpg", 1000, 82),
    "094edad90111.png": ("liebherr-200ech-2012.jpg", 1280, 82),
    "5d5f63f51a8d.png": ("liebherr-200ech-2013.jpg", 900, 82),
    "0fba9447dd26.png": ("crane-hook-sunset.jpg", 1100, 82),
}


def build_photos():
    for src, (dst, maxw, q) in PHOTOS.items():
        im = Image.open(os.path.join(SRC, src))
        im = ImageOps.exif_transpose(im).convert("RGB")
        if im.width > maxw:
            h = round(im.height * maxw / im.width)
            im = im.resize((maxw, h), Image.LANCZOS)
        im.save(os.path.join(OUT, dst), "JPEG", quality=q, optimize=True, progressive=True)
        print(f"photo {dst:40s} {im.size} {os.path.getsize(os.path.join(OUT, dst)) // 1024} KB")


def trim(im, bg=None, tol=18):
    """Trim uniform borders (top/bottom/left/right)."""
    rgb = im.convert("RGB")
    w, h = rgb.size
    px = rgb.load()
    if bg is None:
        corners = [px[0, 0], px[w - 1, 0], px[0, h - 1], px[w - 1, h - 1]]
        bg = max(set(corners), key=corners.count)

    def near(c):
        return all(abs(c[i] - bg[i]) <= tol for i in range(3))

    top = 0
    while top < h and all(near(px[x, top]) for x in range(w)):
        top += 1
    bottom = h - 1
    while bottom > top and all(near(px[x, bottom]) for x in range(w)):
        bottom -= 1
    left = 0
    while left < w and all(near(px[left, y]) for y in range(top, bottom + 1)):
        left += 1
    right = w - 1
    while right > left and all(near(px[right, y]) for y in range(top, bottom + 1)):
        right -= 1
    return im.crop((left, top, right + 1, bottom + 1))


def white_to_alpha(im, thresh=246):
    im = im.convert("RGBA")
    px = im.load()
    w, h = im.size
    for y in range(h):
        for x in range(w):
            r, g, b, a = px[x, y]
            if r >= thresh and g >= thresh and b >= thresh:
                px[x, y] = (r, g, b, 0)
            elif r >= 225 and g >= 225 and b >= 225 and abs(r - g) < 8 and abs(g - b) < 8:
                # soften near-white halo
                px[x, y] = (r, g, b, int(255 * (255 - min(r, g, b)) / 30))
    return im


def build_logos():
    # Make white-background logos transparent so they sit cleanly on white or grey surfaces.
    logos = {
        "d802fc22261a.png": ("scafom-rux.png", False),
        "2d823a3265e2.png": ("wolffkran.png", True),
        "111fa242818e.png": ("kroll.png", True),
        "185bca9ac147.jpg": ("build-king.png", True),
        "d8d3c43c4fba.png": ("hip-hing.png", True),
        "73b169b82bf9.png": ("leighton.png", False),
        "b22baaf4f1cc.png": ("new-world-construction.png", True),
        "b84dab3e33a9.png": ("sun-hung-kai-properties.png", True),
        "94a21be7f06d.png": ("sunley.png", True),
        "cee8085a2c9a.png": ("dragages.png", True),
        "b003f8a21082.png": ("paul-y.png", True),
    }
    for src, (dst, cut) in logos.items():
        im = Image.open(os.path.join(SRC, src)).convert("RGB")
        im = trim(im)
        if cut:
            im = white_to_alpha(im)
            # re-trim transparent border
            bbox = im.getbbox()
            if bbox:
                im = im.crop(bbox)
        else:
            im = im.convert("RGBA")
        # cap size for web
        target_h = 180
        if im.height > target_h:
            w = round(im.width * target_h / im.height)
            im = im.resize((w, target_h), Image.LANCZOS)
        im.save(os.path.join(LOGOS, dst), "PNG", optimize=True)
        print(f"logo  {dst:32s} {im.size} {os.path.getsize(os.path.join(LOGOS, dst)) // 1024} KB")


def circle_crop(im, size):
    im = im.convert("RGB").resize((size, size), Image.LANCZOS).convert("RGBA")
    mask = Image.new("L", (size, size), 0)
    d = ImageDraw.Draw(mask)
    d.ellipse((0, 0, size - 1, size - 1), fill=255)
    out = Image.new("RGBA", (size, size), (0, 0, 0, 0))
    out.paste(im, (0, 0), mask)
    return out


def build_brand():
    src = Image.open(os.path.join(SRC, "2105d038b0fb.png")).convert("RGB")
    w, h = src.size
    # The lockup is 180x180: crane/scaffold icon on top (~0-122px), wordmark below.
    icon = trim(src.crop((0, 0, w, 122)))
    # square canvas for icons: paste icon centred on warm paper circle
    def icon_on_circle(size, bg=(255, 255, 255, 0), pad=0.06, circle=None):
        canvas = Image.new("RGBA", (size, size), bg)
        if circle:
            d = ImageDraw.Draw(canvas)
            d.ellipse((0, 0, size - 1, size - 1), fill=circle)
        inner = int(size * (1 - 2 * pad))
        ic = white_to_alpha(icon.copy())
        bbox = ic.getbbox()
        if bbox:
            ic = ic.crop(bbox)
        ic.thumbnail((inner, inner), Image.LANCZOS)
        canvas.alpha_composite(ic, ((size - ic.width) // 2, (size - ic.height) // 2))
        return canvas

    # Clean icon with transparent background (white -> alpha) for the header mark
    mark = white_to_alpha(icon)
    bbox = mark.getbbox()
    mark = mark.crop(bbox)
    th = 96
    mark = mark.resize((round(mark.width * th / mark.height), th), Image.LANCZOS)
    mark.save(os.path.join(OUT, "logo-mark.png"), "PNG", optimize=True)

    # Favicons: white tile + icon (reads well on any browser chrome)
    for size, name in ((32, "favicon-32.png"), (180, "apple-touch-icon.png"), (192, "icon-192.png"), (512, "icon-512.png")):
        ic = icon_on_circle(size, bg=(255, 255, 255, 0), pad=0.10, circle=(255, 255, 255, 255))
        ic.save(os.path.join(OUT, name), "PNG", optimize=True)

    # Open Graph card 1200x630 built from the Kai Tak aerial
    base = Image.open(os.path.join(OUT, "kai-tak-aerial.jpg")).convert("RGB")
    base = ImageOps.fit(base, (1200, 630), Image.LANCZOS, centering=(0.5, 0.45))
    overlay = Image.new("RGBA", (1200, 630), (0, 0, 0, 0))
    od = ImageDraw.Draw(overlay)
    for y in range(630):
        t = y / 630
        a = int(30 + 190 * max(0, (t - 0.25)) / 0.75)
        od.line([(0, y), (1200, y)], fill=(13, 15, 17, a))
    base = Image.alpha_composite(base.convert("RGBA"), overlay)
    d = ImageDraw.Draw(base)
    try:
        f_big = ImageFont.truetype("/System/Library/Fonts/Helvetica.ttc", 76)
        f_mid = ImageFont.truetype("/System/Library/Fonts/Helvetica.ttc", 30)
        f_small = ImageFont.truetype("/System/Library/Fonts/Helvetica.ttc", 24)
    except Exception:
        f_big = f_mid = f_small = ImageFont.load_default()
    # orange bar
    d.rectangle((72, 388, 132, 396), fill=(228, 80, 26, 255))
    d.text((72, 416), "PROFICIENCY (HK) LIMITED", font=f_big, fill=(255, 255, 255, 255))
    d.text((72, 508), "Scaffolding · Crane sales & rental · Site safety", font=f_mid, fill=(236, 234, 229, 255))
    d.text((72, 560), "Sole Hong Kong agent for SCAFOM-RUX, Wolffkran and Kroll", font=f_small, fill=(228, 80, 26, 255))
    base.convert("RGB").save(os.path.join(OUT, "og-image.jpg"), "JPEG", quality=84, optimize=True, progressive=True)
    print("brand assets written")


def build_docs():
    import shutil
    dsrc = os.path.join(os.path.dirname(ROOT), "pfitnet-research", "docs")
    for f in ("Proficiency_HK_Terms_and_Conditions.pdf", "Liebherr_200_ECH_10_Litronic_Catalogue.pdf"):
        shutil.copyfile(os.path.join(dsrc, f), os.path.join(ROOT, "assets", "docs", f))
        print("doc   ", f, os.path.getsize(os.path.join(ROOT, "assets", "docs", f)) // 1024, "KB")


if __name__ == "__main__":
    build_photos()
    build_logos()
    build_brand()
    build_docs()
