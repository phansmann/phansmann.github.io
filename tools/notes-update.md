# Updating the course pages after a revision of the lecture notes

Source of truth: the LaTeX notes (git repository synced with Overleaf). The web lessons are a
conversion of that source, not of the PDF. `data/notes-sources.yaml` records the converted version.

1. Pull the notes (`git pull` in the notes repository) and note the new commit.
2. List what changed since the converted version:
   `git diff --stat <commit>..HEAD -- Contents/` and `git diff <commit>..HEAD -- Contents/ChapterN_*.tex`.
   Equation and figure numbers come from `main.aux` of the new build: check whether any numbers moved.
3. Update the affected lessons in the course folder (mapping chapter file to folder in
   `data/notes-sources.yaml`, the `section` field of each lesson names its section). Keep the
   conversion rules of the existing lessons (macros in `data/mathmacros.toml`, `\tag{}` with the numbers
   of `main.aux`, box shortcodes).
4. Derived pages:
   - kind "include" (the conformal-map spin-off): nothing to do, the episodes show the course lessons
     through the `include` shortcode. Only check that the section numbers they request still exist.
   - kind "condensed" (the models topic): update the passages that summarise changed sections by hand.
5. Compile the PDF of the same version locally, in a clean copy, and replace `notes.pdf` next to the
   course `_index.md` (set `notesVersion` there if the date changes):

       git -C <notes> archive <commit> | tar -x -C <scratch>
       cd <scratch> && PATH="$HOME/.local/bin:$PATH" latexmk -pdf -interaction=nonstopmode main.tex

   `~/.local/bin/biber` is the arm64 part of TeX Live's biber 2.21 (matching biblatex 3.21), cut out with
   `lipo <texlive>/bin/universal-darwin/biber -thin arm64 -output ~/.local/bin/biber`, because the packed
   universal biber fails with the current `lipo`. Check that no citation key like `[Name2020]` is left in
   the PDF (`pdftotext main.pdf - | grep -c '\[[A-Z][A-Za-z]*[0-9]\{4\}\]'` gives 0).
5b. Figures of the QFT notes (TikZ in `Figures/`, Feynman-diagram styles in `FeynmanDiagrams.tex`) are
   compiled with the notes' own preamble, one figure per page, so they look as in the PDF. In the clean copy:
   take lines 1 to 52 of `main.tex` (the preamble without the title page), append a body such as
   `tools/figures/qft/ch5-diagrams-body.tex`, run `pdflatex`, then `pdfcrop --margins 4` and
   `pdftocairo -svg -f i -l i` for page i. Display equations that contain inline diagrams (`\fdchain`,
   `\fdamp`, `\fdfull`, `\fdfree`) cannot be typeset by KaTeX: they go into the same document as pages and
   appear on the site as `fig` images without caption, with the number written into the image, an alt text
   that reads the equation, and `width` = 1.3 times the natural width (the notes use 11 pt). Inline diagrams
   in running text become words (single line, double line).
6. Set `commit` and `converted` in `data/notes-sources.yaml`, build, check the changed pages, commit.

Text that does not come from the notes (topic introductions, quizzes, captions of new figures, the
zeta topic, the crystal-field crash course whose source is a 2012 PDF) is edited directly on the site.
