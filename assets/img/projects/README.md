# Project photos

The Projects page gallery (`projects.html`) is generated from this folder.

## Add photos to an existing project

1. Open the project's folder, for example `kai-tak-sports-park/`.
2. Upload any `.jpg`, `.jpeg`, `.png`, `.webp` or `.gif` photos into it.
   Photos are shown in filename order, so prefix files with `01-`, `02-`, … to
   control the order. Files starting with `.` or `_` are ignored.
3. Commit and push. Netlify runs `python3 tools/build_projects.py` before
   publishing, so the new photos appear automatically.
   For a local preview, run `python3 tools/build_projects.py` once, then
   `python3 -m http.server 8080`.

## Add a new project

1. Create a new folder here using a lowercase, hyphenated name
   (for example `hong-kong-zhuhai-macao-bridge/`). The folder name becomes the
   link anchor (`projects.html#hong-kong-zhuhai-macao-bridge`).
2. Upload the project's photos into that folder.
3. Optional: add a `title.txt` inside the folder containing the display name
   on its first line (for acronyms or custom casing). Without it, the folder
   name is title-cased automatically.
4. Optional: list the folder name in `order.txt` to choose where the project
   appears in the gallery. Any folder not listed is appended alphabetically.

Each project folder is one group in the gallery: its name sits in the
left-hand column and its photos flow automatically into four masonry columns
beside it. There are no captions, filters or dividers between projects.

## Files in this folder

- `<project-folder>/` — one folder per project with its photos and optional
  `title.txt`.
- `order.txt` — optional display order of project folders (one folder name per
  line, `#` comments allowed).
- `README.md` — this guide (not shown on the site).

Supported formats are read without third-party packages; image dimensions are
extracted by `tools/build_projects.py` and written into the HTML `width` /
`height` attributes. Do not upload `.heic` photos directly — convert them to
`.jpg` first.
