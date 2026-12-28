#!/usr/bin/env python3
"""Search and build the vocabulary. fields/*.md, links.md and
blueprints.md are the only sources; terms.js is generated from them.

  python3 vocab.py find "box that pops up over the page"
  python3 vocab.py find "lag" --field gaming
  python3 vocab.py connect "churn"          what a term is linked to, and how
  python3 vocab.py blueprint "online store" the terms for building something, by stage
  python3 vocab.py fields
  python3 vocab.py build     check every entry, then regenerate terms.js for the pages
"""
import argparse, json, math, re, sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent
WEIGHTS = (("term", 6), ("said", 5), ("means", 3), ("ask", 1))
KEYS = ("term", "means", "said", "ask")
STOP = set("a an and are as at be but by can do for from how i in is it its me my of on or so that the "
           "then there this to up want was what when with you your thing something make need get over too many people".split())


def load():
    terms, errors = [], []
    for path in sorted((ROOT / "fields").glob("*.md")):
        title = section = ""
        seen = set()
        for n, line in enumerate(path.read_text(encoding="utf-8").splitlines(), 1):
            if line.startswith("## "):
                section = line[3:].strip()
            elif line.startswith("# "):
                title = line[2:].strip()
            elif "|" in line and not line.startswith(("---", "Term |")):
                cells = [c.strip() for c in line.strip().strip("|").split("|")]
                where = f"{path.name}:{n}"
                if len(cells) != 4 or not all(cells):
                    errors.append(f"{where}: needs 4 filled columns, found {len(cells)}")
                    continue
                if cells[0].lower() in seen:
                    errors.append(f"{where}: '{cells[0]}' is already in this file")
                seen.add(cells[0].lower())
                entry = dict(zip(KEYS, cells))
                entry["said"] = entry["said"].strip('"')
                terms.append({**entry, "field": path.stem, "title": title, "section": section})
    return terms, errors


def names(term):
    """Every way a link or blueprint may write a term: in full, without the brackets, or one side of a slash."""
    bare = re.sub(r"\s*\([^)]*\)", "", term)
    return {term.lower(), bare.lower(), *(part.strip().lower() for part in bare.split(" / "))}


def resolver(terms, errors):
    full, loose = {}, {}
    for i, t in enumerate(terms):
        full.setdefault(t["term"].lower(), []).append(i)
        for name in names(t["term"]):
            loose.setdefault(name, []).append(i)

    def resolve(name, where):
        field, _, rest = name.partition("/")
        if rest and (ROOT / "fields" / f"{field}.md").exists():
            hits = [i for i in loose.get(rest.lower(), []) if terms[i]["field"] == field]
        else:
            hits = full.get(name.lower()) or loose.get(name.lower(), [])
        if len(hits) == 1:
            return hits[0]
        options = ", ".join(f'{terms[i]["field"]}/{terms[i]["term"]}' for i in hits)
        errors.append(f"{where}: '{name}' " + (f"is in several fields, pick one: {options}" if hits else "is not in fields/"))
    return resolve


def load_links(terms, errors):
    resolve, links, seen = resolver(terms, errors), [], set()
    for n, line in enumerate((ROOT / "links.md").read_text(encoding="utf-8").splitlines(), 1):
        if " | " not in line or line.startswith("Term |"):
            continue
        cells = [c.strip() for c in line.split(" | ")]
        if len(cells) != 3 or not all(cells):
            errors.append(f"links.md:{n}: needs 3 filled columns")
            continue
        a, b = resolve(cells[0], f"links.md:{n}"), resolve(cells[2], f"links.md:{n}")
        if a is None or b is None:
            continue
        if a == b or frozenset((a, b)) in seen:
            errors.append(f"links.md:{n}: repeated or points to itself")
        seen.add(frozenset((a, b)))
        links.append([a, cells[1], b])
    return links


def load_blueprints(terms, errors):
    resolve, prints = resolver(terms, errors), []
    for n, line in enumerate((ROOT / "blueprints.md").read_text(encoding="utf-8").splitlines(), 1):
        where = f"blueprints.md:{n}"
        if line.startswith("## "):
            prints.append({"name": line[3:].strip(), "also": "", "stages": []})
        elif line.startswith("Also: "):
            prints[-1]["also"] = line[6:].strip()
        elif line.startswith("- "):
            stage, _, rest = line[2:].partition(": ")
            ids = [resolve(x.strip(), where) for x in rest.split(";")]
            prints[-1]["stages"].append({"name": stage, "terms": [i for i in ids if i is not None]})
    return prints


def words(text):
    """Lowercase words, with a plural or verb s dropped."""
    return [re.sub(r"(?<=[a-z]{2}[^su\W])s$", "", w) for w in re.findall(r"[a-z0-9]+", text.lower())]


def matches(q, w):
    return w == q or (len(q) > 2 and w.startswith(q)) or (len(w) > 3 and q.startswith(w))


def find(terms, query, field=None):
    """Same scoring as search.js: keep the two in step."""
    qs = [w for w in words(query) if w not in STOP] or words(query)
    phrase = query.lower().strip()
    split = [[(weight, words(t[key])) for key, weight in WEIGHTS] for t in terms]
    scores = [0.0] * len(terms)
    for q in qs:
        found = [max(weight if any(matches(q, w) for w in ws) else 0 for weight, ws in cols) for cols in split]
        rarity = math.log(1 + len(terms) / (1 + sum(map(bool, found))))
        scores = [s + f * rarity for s, f in zip(scores, found)]
    hits = []
    for t, score in zip(terms, scores):
        if not score or (field and field not in t["field"]):
            continue
        name = t["term"].lower()
        hits.append((score + 30 * (phrase in name) + 60 * (phrase == name) + 20 * (phrase in t["said"].lower()), t))
    return [t for _, t in sorted(hits, key=lambda h: -h[0])]


def main():
    p = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    sub = p.add_subparsers(dest="cmd", required=True)
    f = sub.add_parser("find")
    f.add_argument("query", nargs="+")
    f.add_argument("--field")
    f.add_argument("-n", type=int, default=8)
    for name in ("connect", "blueprint"):
        sub.add_parser(name).add_argument("query", nargs="*" if name == "blueprint" else "+")
    sub.add_parser("fields")
    sub.add_parser("build")
    a = p.parse_args()
    terms, errors = load()
    links, prints = load_links(terms, errors), load_blueprints(terms, errors)

    if a.cmd == "find":
        hits = find(terms, " ".join(a.query), a.field)[:a.n]
        for t in hits:
            print(f'{t["term"]}  [{t["field"]}]\n  Means: {t["means"]}\n  Say:   {t["ask"]}\n')
        if not hits:
            sys.exit("No match. Try other everyday words, or add the term to a file in fields/.")
    elif a.cmd == "connect":
        hits = find(terms, " ".join(a.query))
        if not hits:
            sys.exit("No match.")
        me = terms.index(hits[0])
        print(f'{hits[0]["term"]}: {hits[0]["means"]}')
        for x, how, y in links:
            if me in (x, y):
                print(f'  {terms[x]["term"]} {how} {terms[y]["term"]}')
    elif a.cmd == "blueprint":
        want = {w for w in words(" ".join(a.query)) if w not in STOP}
        scored = [(sum(any(matches(q, w) for w in words(b["name"] + " " + b["also"])) for q in want), b) for b in prints]
        best = max(scored, key=lambda s: s[0])
        if not want or not best[0]:
            print("Blueprints: " + ", ".join(b["name"] for b in prints))
            return
        print(best[1]["name"])
        for s in best[1]["stages"]:
            print(f'\n{s["name"]}')
            for i in s["terms"]:
                print(f'  {terms[i]["term"]}: {terms[i]["means"]}')
    elif a.cmd == "fields":
        for name in sorted({t["field"] for t in terms}):
            print(f'{sum(t["field"] == name for t in terms):4}  {name}')
        print(f"{len(terms):4}  total")
    else:
        if errors:
            sys.exit("\n".join(errors))
        rows = ",\n".join(json.dumps(t, ensure_ascii=False) for t in terms)
        edges = ",\n".join(json.dumps(x, ensure_ascii=False) for x in links)
        plans = ",\n".join(json.dumps(x, ensure_ascii=False) for x in prints)
        (ROOT / "terms.js").write_text(f"// Generated by vocab.py build. Edit the .md files instead.\nwindow.TERMS = [\n{rows}\n];\n"
            f"window.LINKS = [\n{edges}\n];\nwindow.BLUEPRINTS = [\n{plans}\n];\n", encoding="utf-8")
        print(f"{len(terms)} entries, {len(links)} connections and {len(prints)} blueprints written to terms.js")


if __name__ == "__main__":
    main()
