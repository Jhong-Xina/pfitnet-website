#!/usr/bin/env python3
"""Inline assets/css/main.css into every HTML page's <head>.

Why: a <link rel="stylesheet"> is a separate request; on slow connections (and in
raw-HTML preview environments) the browser can paint the page unstyled for a
moment before the CSS arrives (FOUC). Embedding the same CSS as a <style> block
in each page makes the very first paint fully styled.

Usage (from the repository root):
    python3 tools/inline_css.py

`assets/css/main.css` stays the single source of truth. Edit it, then re-run
this script to refresh the inline <style data-inline-css="assets/css/main.css">
blocks in every *.html file.
"""
import glob
import os
import re

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
CSS_PATH = os.path.join(ROOT, "assets", "css", "main.css")
OPEN_TAG = '<style data-inline-css="assets/css/main.css">'
CLOSE_TAG = "</style>"


def build_style_block():
    css = open(CSS_PATH, encoding="utf-8").read()
    if "</style" in css.lower():
        raise SystemExit("main.css contains a closing style tag; cannot inline safely")
    # Inline styles are resolved against the page URL (root of the site), not /assets/css/.
    css = css.replace('url("../fonts/', 'url("assets/fonts/')
    return OPEN_TAG + "\n" + css.strip() + "\n" + CLOSE_TAG


def main():
    block = build_style_block()
    pages = sorted(glob.glob(os.path.join(ROOT, "*.html")))
    for path in pages:
        html = open(path, encoding="utf-8").read()
        if OPEN_TAG in html:
            new_html, n = re.subn(re.escape(OPEN_TAG) + r".*?" + CLOSE_TAG, lambda m: block, html, count=1, flags=re.S)
        else:
            link = '<link rel="stylesheet" href="assets/css/main.css">'
            if link not in html:
                print("skip (no stylesheet link found):", os.path.basename(path))
                continue
            new_html = html.replace(link, block, 1)
            n = 1
        if n != 1:
            print("WARN: could not update", os.path.basename(path))
            continue
        if new_html != html:
            open(path, "w", encoding="utf-8").write(new_html)
        print(f"inlined {os.path.getsize(path) // 1024:>3} KB  {os.path.basename(path)}")


if __name__ == "__main__":
    main()
