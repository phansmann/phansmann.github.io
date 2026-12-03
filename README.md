# Group website

Source of the Hansmann Group website, built with [Hugo](https://gohugo.io) and deployed to GitHub Pages at
https://hansmann-group.de/ (custom domain, registered at INWX, DNS and DNSSEC there). The old address
https://phansmann.github.io/ redirects to it as long as the custom domain is set in the Pages settings.
The university page keeps contact information and the team, and links here.

## Work on the site

    brew install hugo        # once (version 0.171.0, as in the deploy workflow)
    hugo server              # preview at http://localhost:1313, reloads on every save

Publishing: every push to `main` builds and deploys the site (`.github/workflows/deploy.yml`).
Work on a branch from `main`, check the preview, then fast-forward `main` and push.

## Layout

- `content/`: the pages, in Markdown.
  - `research/`: themes with artwork and key papers in the front matter (papers by DOI or arXiv id).
  - `publications/`: the list comes from `data/publications.yaml`.
  - `education/`: FAU courses and topics (see below). The old addresses `/teaching/...`, printed in the
    lecture notes PDFs, are kept as redirects (`aliases` in the front matter). Never remove them.
  - `playground/`: three sections shown as posters (`layout: "playground"`): Atoms and Molecules
    (placeholders), Lattices (the Hamiltonian builder, with the Slater-Koster page below it).
  - `software/`, `positions/`, `contact/`: short pages with a banner (`banner:` in the front matter).
  - `impressum.md`, `privacy.md`: legal pages (German binding, English translation).
- `data/`
  - `publications.yaml`: generated. Update with `python3 tools/orcid_import.py` (merges ORCID and arXiv,
    prints a report to review), then commit. Fix errors at the source (orcid.org, arxiv.org). If the arXiv
    interface refuses the request (HTTP 403), do not run the import with ORCID alone: it would drop the
    arXiv-only works and journal references. Add the new entry by hand in the importer's format instead,
    and run the full import later.
  - `journals.yaml`: display names and colour families of the journal badges.
  - `pubtitles.yaml`: corrected titles (chemical formulas with subscripts, garbled ORCID titles). The importer
    applies them after every import, so add a correction there rather than in `publications.yaml`.
  - `pubfigs.yaml`: key-figure thumbnails of recent papers, with licence and credit. Figures without an open
    licence are shown only with `confirmed: true`.
  - `mathmacros.toml`: LaTeX macros of the lecture notes for KaTeX. A broken file in `data/` stops all data
    from loading, and the build then stops with a message.
- `assets/`: CSS (`css/main.css`, dark theme by default), scripts, posters, research artwork,
  publication figures, and the interactive figures in `sims/`.
- `layouts/`: page templates. `_markup/render-passthrough.html` turns LaTeX into KaTeX HTML at build time
  and its inline styles into classes, so the Content Security Policy stays strict.
- `static/css/fonts/`: KaTeX fonts (MIT licence).
- `tools/`: generators (see below). `design/`: the original design mockups, not part of the site.

## Education: courses and topics

- A course is a folder in `content/education/` whose `_index.md` sets `layout: "course"`: one folder per
  chapter, one page bundle per lesson (`section`, `minutes`, `weight`), `problems/`, and `quiz.md` with
  `layout: "quiz"` (questions in the front matter). The browser shuffles the answers at every page load,
  so an explanation names an option by its content, never by its position. The lecture notes go next to
  it as `notes.pdf`.
- A topic (crash course, spin-off, special) sets `layout: "topic"` and holds its lessons directly.
- A course may start as its `_index.md` and `notes.pdf` alone (Classical Mechanics): it shows the PDF and
  the contents from `_index.md`, and the chapter list fills in once lessons are added.
- Lessons converted from LaTeX notes: the version is recorded in `data/notes-sources.yaml`, and
  `tools/notes-update.md` describes how to carry a revision of the notes over. Pages that repeat course
  text show it with `{{< include "/education/..." "3.5.6" >}}` instead of copying it.
- Shortcodes: `box` (key, remark, example, insight, side, exercise), `reveal` (fold-out answer), `fig`,
  `video`, `sim` (interactive figure; `widget="true"` gives the script an empty div), `pycode` (an excerpt
  of the topic's Python script: `{{< pycode has="def name(" >}}` shows the first block of the file, split at
  double blank lines, that contains the text, so a lesson quotes the script instead of copying it).
- A topic may carry a script for download: `script: "name.py"` in its `_index.md`, the file next to it. The
  topic page then shows a download button with the licence line (MIT). Stretching Hydrogen does this.
- Code is highlighted with CSS classes (`[markup.highlight] noClasses = false` in `hugo.toml`, colours in
  `.chroma` in `main.css`), because inline styles are blocked by the Content Security Policy.
- Formulas: `$...$` inline, `$$...$$` display, numbered with `\tag{}`. A line inside `$$...$$` must not
  start with `+`, `-` or `=`. A LaTeX error stops the build.

## Interactive figures and generated artwork

- `assets/sims/<name>.js` registers `window.Sims["<name>"]`, optional `<name>.css` (scoped) and
  `<name>-data.js` (precomputed data). Colours come from the CSS variables and follow the theme.
- Formulas typeset in the browser (the Hamiltonian panel of the builder): `assets/js/katex.min.js`
  (KaTeX 0.16.47, unmodified), loaded only for the simulations listed in `$katexSims` in
  `layouts/_partials/scripts.html`. Use `katex.render` (builds DOM nodes, allowed by the Content Security
  Policy), never `renderToString` with `innerHTML` (inline style attributes, blocked), and rename the
  classes that `assets/css/katex.min.css` prefixes with `katex-` (see `typeset` in `hamiltonian-builder.js`).
- `tools/figures/playground/posters.py`: the three Playground posters (standard library only).
- `tools/hydrogen.py`: data of the home-page animation (H2 with PySCF, DMFT with iterated perturbation
  theory): `uv run -p 3.12 --with 'pyscf==2.8.0' --with scipy python tools/hydrogen.py`.
- `tools/spincharge.py`: spin-charge separation in the t-J chain (QFT course, Sec. 2.4.2).
- `tools/figures/`: TikZ figures with a shared style (`figstyle.tex`). Build a folder with
  `tools/figures/build.sh tools/figures/crystal-field`. Figures with many shaded facets are published as
  WebP with `tools/figures/rasterise.py`. `tools/figures/research/art.py` draws the posters of the
  research page and the page banners. `tools/figures/zeta/` makes the prime-staircase figure.
  `tools/figures/stretching-hydrogen/figures.py` runs the script of the Stretching Hydrogen topic (about a
  minute) and draws the figures of its episodes, the comparison with the IPT data of the home animation and
  the poster `assets/posters/hydrogen.svg`. The home animation links to that topic (`heroLink` in
  `content/_index.md`, the optional `link` of the `sim` partial).

## Security rules

- No external resources: fonts, scripts and libraries are served from this repository.
- No inline scripts or styles: the Content Security Policy in `layouts/_partials/head.html` blocks them.
- Raw HTML in Markdown is disabled.
- GitHub Actions are pinned to commit hashes, the Hugo download is checksum verified,
  and Dependabot proposes updates weekly.
- No personal data of group members on the site. The team list stays on the university page.
