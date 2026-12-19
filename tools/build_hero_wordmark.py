#!/usr/bin/env python3
"""Build the inline SVG wordmark used by the home hero load-in.

Why: the hero lockup has to "draw on" letter by letter, which means each
character must be a real SVG path with an animatable stroke — a live text /
HTML wordmark cannot be stroke-drawn. This script converts "PROFICIENCY" /
"(HK) LIMITED" from the site's self-hosted Archivo variable font into outlined
SVG paths using fontTools (instancer at wght=800, wdth=122 + SVGPathPen).

The generated SVG is written into index.html between the HERO-WORDMARK:START /
END comment markers; styling and the stroke-dash drawing animation live in
assets/css/main.css. Re-run after changing the wordmark text, type scale,
tracking or source font:

    python3 tools/build_hero_wordmark.py
"""
import os
import re

from fontTools.pens.boundsPen import BoundsPen
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
from fontTools.ttLib import TTFont
from fontTools.varLib.instancer import instantiateVariableFont

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
FONT_PATH = os.path.join(ROOT, "assets", "fonts", "archivo-normal.woff2")
INDEX_PATH = os.path.join(ROOT, "index.html")

# Layout units: base font-size = 100, accent (P, (HK), L) = 1.18x, tracking
# -0.035em (computed against the base size, inherited by the accent spans).
BASE_SCALE = 0.1
HI_SCALE = 0.118
TRACKING = -3.5
# Only kerning pair in these two lines at wght=800 / wdth=122 (browser-measured
# C -> Y advance reduction, in the same 100px-base units).
KERN = {("C", "Y"): -2.384}
MARGIN = 5.0
# Extra vertical air between the two rows on top of the old 0.8 line-height
# box (client tweak: "the 1st row and second row should be slightly more
# apart"); in the 100px-base units this adds ~6.7px at 1440 and ~1.8px at 390.
ROW_GAP_EXTRA = 8.0

TOP = [("P", True)] + [(ch, False) for ch in "ROFICIENCY"]
BOTTOM = [(ch, ch in "(HK)L") for ch in "(HK) LIMITED"]

START = "<!-- HERO-WORDMARK:START -->"
END = "<!-- HERO-WORDMARK:END -->"


def fmt(value):
    text = f"{value:.2f}".rstrip("0").rstrip(".")
    if text in ("-0", ""):
        return "0"
    return text


def layout_line(chars, hmtx, cmap):
    """Return glyph entries and the x origin of the N in PROFICIENCY."""
    x = 0.0
    entries = []
    n_origin = None
    for i, (ch, hi) in enumerate(chars):
        scale = HI_SCALE if hi else BASE_SCALE
        if ch != " ":
            if ch == "N":
                n_origin = x
            entries.append({"ch": ch, "hi": hi, "x": x, "scale": scale, "glyph": cmap[ord(ch)]})
        nxt = chars[i + 1][0] if i + 1 < len(chars) else ""
        advance = hmtx[cmap[ord(ch)]][0] * scale + TRACKING
        if nxt:
            advance += KERN.get((ch, nxt), 0.0)
        x += advance
    return entries, x, n_origin


def build():
    font = instantiateVariableFont(
        TTFont(FONT_PATH), {"wght": 800, "wdth": 122}, inplace=True
    )
    cmap = font.getBestCmap()
    glyph_set = font.getGlyphSet()
    hmtx = font["hmtx"]
    upem = font["head"].unitsPerEm
    ascent = font["hhea"].ascent / upem
    descent = font["hhea"].descent / upem  # negative

    top, top_end, n_origin = layout_line(TOP, hmtx, cmap)
    bottom, bottom_end, _ = layout_line(BOTTOM, hmtx, cmap)
    shift = n_origin  # "(" starts directly under the "n" of PROFICIENCY

    # 0.8 unitless line-height set each line box to 94.4 units, its baseline
    # 86.612 units below the box top (half-leading + Archivo ascent at 118);
    # ROW_GAP_EXTRA opens the gap between PROFICIENCY and (HK) LIMITED a little.
    line_box = 0.8 * 100 * 1.18 + ROW_GAP_EXTRA
    half_leading = (line_box - (ascent - descent) * 118) / 2
    baseline_top = half_leading + ascent * 118
    baseline_bottom = baseline_top + line_box

    lines = [(top, 0.0, baseline_top), (bottom, shift, baseline_bottom)]

    # Ink bounds (for the viewBox) and the glyph path list.
    glyphs = []
    min_x = min_y = float("inf")
    max_x = max_y = float("-inf")
    order = 0
    for entries, offset, baseline in lines:
        for item in entries:
            bounds_pen = BoundsPen(glyph_set)
            glyph_set[item["glyph"]].draw(bounds_pen)
            x0, y0, x1, y1 = bounds_pen.bounds
            scale = item["scale"]
            origin_x = offset + item["x"]
            min_x = min(min_x, origin_x + x0 * scale)
            max_x = max(max_x, origin_x + x1 * scale)
            min_y = min(min_y, baseline - y1 * scale)
            max_y = max(max_y, baseline - y0 * scale)

            path_pen = SVGPathPen(glyph_set, ntos=fmt)
            transform_pen = TransformPen(
                path_pen, (scale, 0, 0, -scale, origin_x, baseline)
            )
            glyph_set[item["glyph"]].draw(transform_pen)
            glyphs.append(
                {
                    "d": path_pen.getCommands(),
                    "hi": item["hi"],
                    "order": order,
                    "ch": item["ch"],
                }
            )
            order += 1

    width = max_x - min_x + 2 * MARGIN
    height = max_y - min_y + 2 * MARGIN
    dx = MARGIN - min_x
    dy = MARGIN - min_y

    out = []
    out.append(
        f'<svg class="hero__intro-word" viewBox="0 0 {fmt(width)} {fmt(height)}" '
        f'width="{fmt(width)}" height="{fmt(height)}" role="presentation" '
        f'focusable="false">'
    )
    out.append(f'  <g transform="translate({fmt(dx)} {fmt(dy)})">')
    for glyph in glyphs:
        cls = "hero__intro-glyph"
        if glyph["hi"]:
            cls += " hero__intro-glyph--hi"
        out.append(
            f'    <path class="{cls}" style="--n:{glyph["order"]}" '
            f'pathLength="1" d="{glyph["d"]}"/>'
        )
    out.append("  </g>")
    out.append("</svg>")
    svg_lines = out

    html = open(INDEX_PATH, encoding="utf-8").read()
    pattern = re.compile(
        r"(?P<indent>[ \t]*)" + re.escape(START) + r".*?" + re.escape(END), re.S
    )
    match = pattern.search(html)
    if not match:
        raise SystemExit("HERO-WORDMARK markers not found in index.html")
    indent = match.group("indent")
    body = "\n".join(indent + line for line in svg_lines)
    replacement = f"{indent}{START}\n{body}\n{indent}{END}"
    html = pattern.sub(lambda _: replacement, html, count=1)
    open(INDEX_PATH, "w", encoding="utf-8").write(html)

    print(
        f"wordmark SVG: {len(glyphs)} glyphs, viewBox 0 0 {fmt(width)} {fmt(height)}, "
        f"top end {top_end:.2f}, bottom end {bottom_end:.2f}+{shift:.2f}, "
        f"{sum(len(g['d']) for g in glyphs)} path chars"
    )


if __name__ == "__main__":
    build()
