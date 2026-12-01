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
5. Replace `notes.pdf` next to the course `_index.md` with the PDF of the same version, and set
   `notesVersion` there.
6. Set `commit` and `converted` in `data/notes-sources.yaml`, build, check the changed pages, commit.

Text that does not come from the notes (topic introductions, quizzes, captions of new figures, the
zeta topic, the crystal-field crash course whose source is a 2012 PDF) is edited directly on the site.
