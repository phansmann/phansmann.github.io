# Group website

Source of the research group website, built with [Hugo](https://gohugo.io) and deployed to GitHub Pages.
The university page is reduced to contact information and the team, and links here.

## Work on the site locally

    brew install hugo        # once
    hugo server              # preview at http://localhost:1313, reloads on every save

## Layout

- `content/`: the pages, in Markdown. Edit text here.
- `data/publications.yaml`: publication list, generated. Update with `python3 tools/orcid_import.py`
  (merges ORCID and arXiv, prints a report to review), then commit. Fix errors at the source (orcid.org, arxiv.org).
- `assets/sims/<name>.js`: one self-contained simulation per file. Embed in a page with
  `{{< sim name="ising" caption="..." >}}`. The file only needs to register `window.Sims.<name>`.
- `assets/css/main.css`: the design (dark theme by default, light on request).
- `layouts/`: page templates.
- `design/`: the original design mockups, kept for reference. Not part of the site.

## Security rules

- No external resources: fonts, scripts and libraries are served from this repository.
- No inline scripts or styles: the Content Security Policy in `layouts/_partials/head.html` blocks them.
- Raw HTML in Markdown is disabled.
- GitHub Actions are pinned to commit hashes, the Hugo download is checksum verified,
  and Dependabot proposes updates weekly.

## Courses

A course is a folder under `content/education/` with an `_index.md` that sets `layout: "course"`
(see `qft-condensed-matter/_index.md`). Inside:

- one folder per chapter with an `_index.md` (`weight` gives the order),
- one Markdown file per lesson (`weight`, `minutes`, `description`),
- `quiz.md` with `layout: "quiz"` and the questions in the front matter (format documented in the
  example file). Answers are checked in the browser. Nothing is stored or sent.
- the lecture notes as `notes.pdf` next to the course `_index.md`, with `notesVersion` set there.

Formulas use LaTeX: `$...$` inline, `$$...$$` display. They are converted to MathML at build time,
and a LaTeX error stops the build. Posters are SVG files in `assets/posters/`.

## Computed animations

- `tools/hydrogen.py` writes `assets/sims/hydrogen-data.js` for the home page (H2 with PySCF, DMFT with
  iterated perturbation theory): `uv run -p 3.12 --with 'pyscf==2.8.0' --with scipy python tools/hydrogen.py`.
- `tools/spincharge.py` writes `assets/sims/spincharge-data.js` (t-J chain, Sec. 2.4.2 of the QFT course).
