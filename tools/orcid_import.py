#!/usr/bin/env python3
"""Build data/publications.yaml from ORCID and arXiv.

Usage (from the repository root):
    python3 tools/orcid_import.py            # writes data/publications.yaml, prints a review report
    python3 tools/orcid_import.py --dry-run  # report only

Sources (public APIs, no keys, standard library only):
  ORCID  0000-0002-0330-7927: the curated list of works.
  arXiv  author "Hansmann" with first initial P: arXiv ids, and the journal reference
         and DOI that authors add once a preprint is published.

Rules:
  * Peer-reviewed = has a journal DOI or journal reference, from ORCID or from arXiv.
  * A preprint that has been published is folded into the published article (its arXiv
    link is kept). Only unpublished preprints are listed as preprints.
  * Entries are matched by arXiv id, then DOI, then title similarity.
  * Works found only on arXiv are included and listed in the report for review.

Run it by hand, review the report and the diff, and commit. The site build never
touches the network.
"""
import argparse
import difflib
import html
import json
import re
import sys
import urllib.request
import xml.etree.ElementTree as ET
from pathlib import Path

ORCID = "0000-0002-0330-7927"
ORCID_API = f"https://pub.orcid.org/v3.0/{ORCID}"
ARXIV_API = "https://export.arxiv.org/api/query?search_query=au:Hansmann&max_results=1000"
OUT = Path(__file__).resolve().parent.parent / "data" / "publications.yaml"
MATCH = 0.80  # title similarity needed to treat two records as the same work
FUZZY = []  # title-only merges below 0.95 similarity, shown in the report
NS = {"a": "http://www.w3.org/2005/Atom", "x": "http://arxiv.org/schemas/atom"}


def fetch(url, accept):
    req = urllib.request.Request(url, headers={"Accept": accept, "User-Agent": "publication-import"})
    with urllib.request.urlopen(req, timeout=60) as r:
        return r.read()


def clean(text):
    """Strip HTML/MathML tags and simple LaTeX, normalise spaces."""
    t = re.sub(r"<[^>]+>", "", html.unescape(text or ""))
    t = re.sub(r"\[Formula: see text\]", "", t)
    t = re.sub(r"\\(?:mathrm|textrm|text|it|bf)\s*", "", t)
    t = t.replace("$", "").replace("_{", "").replace("^{", "").replace("{", "").replace("}", "")
    t = re.sub(r"(?<=[A-Za-z0-9])_(?=\d)", "", t)
    return re.sub(r"\s+", " ", t).strip()


def norm(title):
    return re.sub(r"[^a-z0-9]", "", clean(title).lower())


def similar(a, b):
    return difflib.SequenceMatcher(None, norm(a), norm(b)).ratio()


def arxiv_from_doi(doi):
    m = re.match(r"10\.48550/arxiv\.(.+)", doi or "", re.I)
    return m.group(1) if m else ""


# ---------------------------------------------------------------- ORCID

def bibtex_authors(citation):
    m = re.search(r"author\s*=\s*[{\"](.+?)[}\"]\s*,?\s*\n", citation or "", re.S | re.I)
    if not m:
        return []
    out = []
    for a in re.split(r"\s+and\s+", m.group(1)):
        a = a.replace("{", "").replace("}", "").strip()
        if "," in a:
            last, first = [s.strip() for s in a.split(",", 1)]
            a = f"{first} {last}"
        out.append(a)
    return out


def orcid_entries():
    groups = json.loads(fetch(f"{ORCID_API}/works", "application/json"))["group"]
    # every record, not only the one ORCID displays per group: the merge step picks the best
    codes = [str(w["put-code"]) for g in groups for w in g["work-summary"]]
    works = []
    for i in range(0, len(codes), 100):  # bulk endpoint: at most 100 put-codes
        bulk = json.loads(fetch(f"{ORCID_API}/works/{','.join(codes[i:i + 100])}", "application/json"))["bulk"]
        works += [b["work"] for b in bulk if "work" in b]
    out = []
    for w in works:
        ids = {e["external-id-type"].lower(): e["external-id-value"]
               for e in (w.get("external-ids") or {}).get("external-id", [])}
        date = w.get("publication-date") or {}
        doi, arxiv = ids.get("doi", ""), ids.get("arxiv", "")
        if arxiv_from_doi(doi):  # some Scopus imports carry the arXiv DOI instead of the journal DOI
            arxiv, doi = arxiv_from_doi(doi), ""
        journal = clean((w.get("journal-title") or {}).get("value"))
        if journal.lower() == "arxiv":
            journal = ""
        contribs = (w.get("contributors") or {}).get("contributor") or []
        authors = [clean((c.get("credit-name") or {}).get("value")) for c in contribs]
        authors = [a for a in authors if a] or bibtex_authors((w.get("citation") or {}).get("citation-value"))
        raw = w["title"]["title"]["value"]
        out.append({
            "badtitle": "[Formula" in raw,  # PubMed placeholder: prefer the title of a matching record
            "title": clean(raw),
            "authors": authors,
            "journal": journal,
            "year": int(((date.get("year") or {}).get("value")) or 0),
            "month": int(((date.get("month") or {}).get("value")) or 0),
            "doi": doi, "arxiv": re.sub(r"v\d+$", "", arxiv.lower().replace("arxiv:", "")),
        })
    return out


# ---------------------------------------------------------------- arXiv

def arxiv_entries():
    root = ET.fromstring(fetch(ARXIV_API, "application/atom+xml"))
    out = []
    for e in root.findall("a:entry", NS):
        authors = [a.find("a:name", NS).text.strip() for a in e.findall("a:author", NS)]
        if not any("Hansmann" in a and a.split()[0].startswith("P") for a in authors):
            continue
        jr, doi = e.find("x:journal_ref", NS), e.find("x:doi", NS)
        jref = " ".join(jr.text.split()) if jr is not None else ""
        m = re.search(r"\((\d{4})\)", jref)
        jref = re.sub(r"\s*\(\d{4}\)\s*$", "", jref)  # the year is shown separately
        out.append({
            "title": clean(e.find("a:title", NS).text),
            "authors": authors,
            "arxiv": re.sub(r"v\d+$", "", e.find("a:id", NS).text.rsplit("/abs/", 1)[-1]),
            "doi": doi.text.strip() if doi is not None else "",
            "jref": jref,
            "year": int(m.group(1)) if m else int(e.find("a:published", NS).text[:4]),
        })
    return out


# ---------------------------------------------------------------- merge

def find(entries, rec):
    """Best match for rec among entries: arXiv id, then DOI, then title."""
    for e in entries:
        if rec.get("arxiv") and e.get("arxiv") == rec["arxiv"]:
            return e
    for e in entries:
        if rec.get("doi") and e.get("doi") and e["doi"].lower() == rec["doi"].lower():
            return e
    best = max(entries, key=lambda e: similar(e["title"], rec["title"]), default=None)
    if best is None:
        return None
    score = similar(best["title"], rec["title"])
    if MATCH <= score < 0.95:
        FUZZY.append((score, rec["title"], best["title"]))
    return best if score >= MATCH else None


def absorb(into, other):
    """Copy what `into` lacks from `other`."""
    if into.get("badtitle") and other.get("title") and not other.get("badtitle"):
        into["title"], into["badtitle"] = other["title"], False
    for k in ("doi", "arxiv", "journal", "year"):
        if not into.get(k) and other.get(k):
            into[k] = other[k]
    if not into["authors"] and other.get("authors"):
        into["authors"] = other["authors"]


def build(orcid, arxiv, report):
    # 1. collapse ORCID duplicates (a preprint record next to its published record);
    #    published records go first so they become the surviving entry
    entries = []
    for rec in sorted(orcid, key=lambda r: bool(r["doi"] or r["journal"]), reverse=True):
        hit = find(entries, rec)
        if hit:
            absorb(hit, rec)
        else:
            entries.append(rec)
    # 2. add arXiv: ids, publication status, missing DOIs and authors
    for a in arxiv:
        hit = find(entries, a)
        if hit:
            if not hit["journal"] and a["jref"]:
                hit["journal"] = a["jref"]
                hit["year"], hit["month"] = a["year"], 0  # publication year, not preprint year
                report["published_via_arxiv"].append(hit)
            if not hit["doi"] and a["doi"]:
                hit["doi"] = a["doi"]
                report["doi_from_arxiv"].append(hit)
            absorb(hit, {"arxiv": a["arxiv"], "authors": a["authors"], "year": a["year"], "title": a["title"]})
        else:
            new = {"title": a["title"], "authors": a["authors"], "journal": a["jref"], "year": a["year"],
                   "month": 0, "doi": a["doi"], "arxiv": a["arxiv"]}
            entries.append(new)
            report["arxiv_only"].append(new)
    # 3. a preprint can turn out (via arXiv) to carry the DOI of a published entry: merge those
    merged = []
    for e in entries:
        twin = next((m for m in merged if e["doi"] and m["doi"].lower() == e["doi"].lower()), None)
        if twin:
            keep, drop = (twin, e) if twin.get("journal") or not e.get("journal") else (e, twin)
            absorb(keep, drop)
            if keep is e:
                merged[merged.index(twin)] = e
        else:
            merged.append(e)
    entries = merged
    # 4. classify
    for e in entries:
        e["preprint"] = not (e["doi"] or e["journal"])
        if e["preprint"]:
            e["journal"] = "arXiv preprint"
        if not e["authors"]:
            report["no_authors"].append(e)
    return sorted(entries, key=lambda e: (e["year"], e["month"]), reverse=True)


# ---------------------------------------------------------------- output

def q(s):
    return '"' + s.replace("\\", "\\\\").replace('"', '\\"') + '"'


def dump(entries):
    lines = [f"# Generated by tools/orcid_import.py from ORCID {ORCID} and arXiv. Do not edit by hand:",
             "# fix the record on orcid.org or arxiv.org and re-run the script. Newest first."]
    for e in entries:
        lines += [f"- title: {q(e['title'])}",
                  "  authors: [" + ", ".join(q(a) for a in e["authors"]) + "]",
                  f"  journal: {q(e['journal'])}",
                  f"  year: {e['year']}"]
        if e["doi"]:
            lines.append(f"  doi: {q(e['doi'])}")
        if e["arxiv"]:
            lines.append(f"  arxiv: {q(e['arxiv'])}")
        if e["preprint"]:
            lines.append("  preprint: true")
    return "\n".join(lines) + "\n"


def apply_title_fixes(entries):
    """Replace titles by the corrected ones in data/pubtitles.yaml (matched by doi, else arxiv).
    The file is a plain list of '- doi:/arxiv:' blocks with 'title:' lines (simple YAML, read without a library)."""
    path = OUT.parent / "pubtitles.yaml"
    if not path.exists():
        return 0
    fixes, cur = {}, {}
    for line in path.read_text(encoding="utf-8").splitlines():
        s = line.strip()
        if s.startswith("#") or not s:
            continue
        if s.startswith("- "):
            if cur.get("title") and (cur.get("doi") or cur.get("arxiv")):
                fixes[cur.get("doi") or cur.get("arxiv")] = cur["title"]
            cur, s = {}, s[2:]
        k, _, v = s.partition(":")
        v = v.strip()
        if v[:1] in "'\"" and v[-1:] == v[:1]:
            v = v[1:-1].replace("''", "'") if v[0] == "'" else v[1:-1]
        cur[k.strip()] = v
    if cur.get("title") and (cur.get("doi") or cur.get("arxiv")):
        fixes[cur.get("doi") or cur.get("arxiv")] = cur["title"]
    n = 0
    for e in entries:
        t = fixes.get(e["doi"]) or fixes.get(e["arxiv"])
        if t:
            e["title"], n = t, n + 1
    return n


def main():
    ap = argparse.ArgumentParser(description=__doc__.splitlines()[0])
    ap.add_argument("--dry-run", action="store_true")
    args = ap.parse_args()
    report = {k: [] for k in ("published_via_arxiv", "doi_from_arxiv", "arxiv_only", "no_authors")}
    orcid, arxiv = orcid_entries(), arxiv_entries()
    entries = build(orcid, arxiv, report)
    pre = [e for e in entries if e["preprint"]]
    p = lambda *a: print(*a, file=sys.stderr)
    p(f"ORCID {len(orcid)} works + arXiv {len(arxiv)} papers -> {len(entries)} entries: "
      f"{len(entries) - len(pre)} peer-reviewed, {len(pre)} preprints, "
      f"{sum(bool(e['arxiv']) for e in entries)} with arXiv link")
    sections = [("Published according to arXiv journal reference (ORCID has only the preprint)", "published_via_arxiv"),
                ("Journal DOI taken from arXiv (missing on ORCID)", "doi_from_arxiv"),
                ("Found only on arXiv, not on ORCID: check these are yours", "arxiv_only"),
                ("No author list in either source", "no_authors")]
    for head, key in sections:
        if report[key]:
            p(f"\n{head}:")
            for e in report[key]:
                p(f"  {e['year']} {e['title'][:70]} | {e['journal'][:40] or 'preprint'} | {e['doi'] or e['arxiv']}")
    nojournal = [e for e in entries if not e["preprint"] and not e["journal"]]
    if nojournal:
        p("\nPublished (DOI known) but no journal name in either source:")
        for e in nojournal:
            p(f"  {e['year']} {e['title'][:70]} | {e['doi']}")
    if FUZZY:
        p("\nMerged by title similarity only (check):")
        for sc, a, b in FUZZY:
            p(f"  {sc:.2f}  {a[:60]}\n        = {b[:60]}")
    p("\nUnpublished preprints:")
    for e in pre:
        p(f"  {e['year']} {e['title'][:70]} | arXiv:{e['arxiv']}")
    p(f"\nCorrected titles from data/pubtitles.yaml: {apply_title_fixes(entries)}")
    if not args.dry_run:
        OUT.write_text(dump(entries), encoding="utf-8")
        p(f"\nwrote {OUT}")


if __name__ == "__main__":
    main()
