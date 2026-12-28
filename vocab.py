#!/usr/bin/env python3
"""Search and build the vocabulary.

The Markdown tables in fields/, links.md, blueprints.md and sources.md are the only sources.
assets/terms.js is generated from them.

    python3 vocab.py find "box that pops up over the page"
    python3 vocab.py find "lag" --field gaming
    python3 vocab.py connect "churn"            what a term is linked to, and how
    python3 vocab.py blueprint "online store"   the terms for building something, by stage
    python3 vocab.py fields
    python3 vocab.py build                      check every entry, then regenerate terms.js
"""

from __future__ import annotations

import argparse
import json
import math
import re
import sys
from collections import Counter
from dataclasses import asdict, dataclass, field
from pathlib import Path
from urllib.parse import urlparse

ROOT = Path(__file__).resolve().parent
OUTPUT = Path("assets") / "terms.js"

TERM_COLUMNS = 4
LINK_COLUMNS = 3
SOURCE_COLUMNS = 3
SHORTEST_PREFIX = 3
"""A query word this long or longer also matches the start of a longer word."""

# Keep the weights, bonuses and stop words in step with assets/search.js.
WEIGHTS = {"term": 6, "said": 5, "means": 3, "ask": 1}
BONUS_IN_NAME = 30
BONUS_EXACT_NAME = 60
BONUS_IN_SAID = 20
STOP_WORDS = frozenset(
    (
        "a an and are as at be but by can do for from how i in is it its me my of on or so that "
        "the then there this to up want was what when with you your thing something make need "
        "get over too many people"
    ).split()
)

# Drafting a blueprint. Keep all of this in step with assets/search.js too.
GENERIC_WORDS = frozenset(
    (
        "app application website web site page online digital tool platform software system "
        "service program project idea build create new simple small good best about where who "
        "people person user find finder help helper let make run start own local"
    ).split()
)
"""Words that say little about what an idea is for."""
STAGES = ("Decide", "Design", "Build", "Launch", "Grow")
STAGE_SIZE = 4
SMALLEST_DRAFT = 4
"""A draft with fewer terms than this isn't worth showing."""
DRAFT_WEIGHTS = {"term": 6, "said": 4, "means": 1}
CLOSE_PREFIX = 4
CLOSE_ENDING = 3
SEEDS = 12
LINK_STEPS = 3
FIELD_CUT = 0.6
"""A field must match at least this share as well as the best field."""
SEED_CUT = 0.45
"""A term must score at least this share of the best match to start a draft."""
LINK_SHARE = 0.5
"""How much of a term's score passes to the terms linked to it."""
FIELD_STAGES = {
    "3d-motion-graphics": "Design",
    "ai-ml": "Build",
    "automation-integration": "Build",
    "backend-api": "Build",
    "business-startup": "Decide",
    "business-startup/Metrics": "Grow",
    "business-startup/Operations": "Launch",
    "crypto-web3": "Build",
    "data-analytics": "Build",
    "data-analytics/Presenting": "Design",
    "databases": "Build",
    "design-ui-ux": "Design",
    "devops-cloud": "Launch",
    "devops-cloud/Git and code flow": "Build",
    "ecommerce-payments": "Build",
    "ecommerce-payments/Store": "Design",
    "education-learning": "Build",
    "education-learning/Designing a course": "Design",
    "finance-accounting": "Build",
    "finance-accounting/Planning": "Decide",
    "food-cooking": "Build",
    "food-cooking/Restaurants": "Launch",
    "gaming": "Build",
    "gaming/Business and player terms": "Grow",
    "gaming/Design": "Design",
    "gaming/Genres": "Decide",
    "hardware-iot-robotics": "Build",
    "health-fitness": "Build",
    "hr-hiring-careers": "Launch",
    "law-contracts": "Decide",
    "marketing-growth": "Grow",
    "mobile": "Build",
    "mobile/Interface": "Design",
    "mobile/Releasing": "Launch",
    "product-project": "Decide",
    "real-estate": "Decide",
    "science-research": "Decide",
    "security-privacy": "Launch",
    "stocks-investing": "Build",
    "stocks-investing/Risk and performance": "Decide",
    "testing-debugging": "Launch",
    "travel-hospitality": "Build",
    "travel-hospitality/Planning a trip": "Design",
    "travel-hospitality/Running a stay or tour": "Grow",
    "vibecoding": "Build",
    "vibecoding/Describing what you want": "Decide",
    "video-audio-photo": "Build",
    "video-audio-photo/Camera and photo": "Design",
    "web-frontend": "Build",
    "web-frontend/Page parts": "Design",
    "writing-content": "Design",
}
"""The stage each field belongs to. "field/Section" overrides the whole field."""


@dataclass(frozen=True)
class Term:
    """One row of a table in fields/."""

    term: str
    means: str
    said: str
    ask: str
    field: str
    title: str
    section: str


@dataclass(frozen=True)
class Link:
    """A sentence joining two terms, which are stored as positions in the term list."""

    source: int
    how: str
    target: int


@dataclass
class Stage:
    """One step of a blueprint."""

    name: str
    terms: list[int]


@dataclass
class Blueprint:
    """The terms for building one kind of thing, in order."""

    name: str
    also: str = ""
    stages: list[Stage] = field(default_factory=list)


@dataclass(frozen=True)
class Source:
    """A verified reference link for one term."""

    title: str
    url: str


@dataclass
class Vocabulary:
    """Everything read from the Markdown files, with any problems found on the way."""

    terms: list[Term]
    links: list[Link]
    blueprints: list[Blueprint]
    sources: dict[int, Source]
    errors: list[str]


# ---- Reading the tables


def split_row(line: str) -> list[str]:
    """Return the cells of one Markdown table row."""
    return [cell.strip() for cell in line.strip().strip("|").split("|")]


def is_data_row(line: str) -> bool:
    """Tell a table row from a heading, a divider or prose."""
    return "|" in line and not line.startswith(("---", "Term |", "field/Term |"))


def load_field(path: Path, errors: list[str]) -> list[Term]:
    """Read one file from fields/, adding any problem to errors."""
    terms: list[Term] = []
    seen: set[str] = set()
    title = section = ""
    for number, line in enumerate(path.read_text(encoding="utf-8").splitlines(), 1):
        if line.startswith("## "):
            section = line.removeprefix("## ").strip()
        elif line.startswith("# "):
            title = line.removeprefix("# ").strip()
        elif is_data_row(line):
            where = f"{path.name}:{number}"
            cells = split_row(line)
            if len(cells) != TERM_COLUMNS or not all(cells):
                errors.append(f"{where}: needs {TERM_COLUMNS} filled columns, found {len(cells)}")
                continue
            name, means, said, ask = cells
            if name.lower() in seen:
                errors.append(f"{where}: '{name}' is already in this file")
            seen.add(name.lower())
            terms.append(Term(name, means, said.strip('"'), ask, path.stem, title, section))
    return terms


def spellings(term: str) -> set[str]:
    """Return every way a link may write a term.

    That is the full name, the name without brackets, or one side of a slash.
    """
    bare = re.sub(r"\s*\([^)]*\)", "", term)
    return {term.lower(), bare.lower(), *(part.strip().lower() for part in bare.split(" / "))}


class Resolver:
    """Turns a name written in links.md or blueprints.md into a position in the term list."""

    def __init__(self, terms: list[Term], errors: list[str]) -> None:
        """Index the terms by full name and by every other accepted spelling."""
        self.terms = terms
        self.errors = errors
        self.fields = {term.field for term in terms}
        self.full: dict[str, list[int]] = {}
        self.loose: dict[str, list[int]] = {}
        for position, term in enumerate(terms):
            self.full.setdefault(term.term.lower(), []).append(position)
            for name in spellings(term.term):
                self.loose.setdefault(name, []).append(position)

    def __call__(self, name: str, where: str) -> int | None:
        """Return the position for a name, or record a problem and return None."""
        prefix, _, rest = name.partition("/")
        if rest and prefix in self.fields:
            hits = [p for p in self.loose.get(rest.lower(), []) if self.terms[p].field == prefix]
        else:
            hits = self.full.get(name.lower()) or self.loose.get(name.lower(), [])
        if len(hits) == 1:
            return hits[0]
        if hits:
            options = ", ".join(f"{self.terms[p].field}/{self.terms[p].term}" for p in hits)
            self.errors.append(f"{where}: '{name}' is in several places, pick one: {options}")
        else:
            self.errors.append(f"{where}: '{name}' is not in fields/")
        return None


def load_links(path: Path, resolve: Resolver) -> list[Link]:
    """Read links.md, refusing repeats and links from a term to itself."""
    links: list[Link] = []
    seen: set[frozenset[int]] = set()
    for number, line in enumerate(path.read_text(encoding="utf-8").splitlines(), 1):
        if not is_data_row(line):
            continue
        where = f"{path.name}:{number}"
        cells = split_row(line)
        if len(cells) != LINK_COLUMNS or not all(cells):
            resolve.errors.append(f"{where}: needs {LINK_COLUMNS} filled columns")
            continue
        source, target = resolve(cells[0], where), resolve(cells[2], where)
        if source is None or target is None:
            continue
        pair = frozenset((source, target))
        if source == target or pair in seen:
            resolve.errors.append(f"{where}: repeats an earlier link or points to itself")
        seen.add(pair)
        links.append(Link(source, cells[1], target))
    return links


def load_blueprints(path: Path, resolve: Resolver) -> list[Blueprint]:
    """Read blueprints.md: a heading, an "Also:" line, then one bullet per stage."""
    blueprints: list[Blueprint] = []
    for number, line in enumerate(path.read_text(encoding="utf-8").splitlines(), 1):
        if line.startswith("## "):
            blueprints.append(Blueprint(line.removeprefix("## ").strip()))
        elif blueprints and line.startswith("Also: "):
            blueprints[-1].also = line.removeprefix("Also: ").strip()
        elif blueprints and line.startswith("- "):
            name, _, rest = line.removeprefix("- ").partition(": ")
            found = [resolve(part.strip(), f"{path.name}:{number}") for part in rest.split(";")]
            blueprints[-1].stages.append(Stage(name, [p for p in found if p is not None]))
    return blueprints


def is_valid_url(url: str) -> bool:
    """Tell whether a source link is a well-formed https URL."""
    parsed = urlparse(url)
    return parsed.scheme == "https" and bool(parsed.netloc) and not any(c.isspace() for c in url)


def load_sources(path: Path, resolve: Resolver) -> dict[int, Source]:
    """Read sources.md, checking field/Term names, duplicates and https URLs."""
    sources: dict[int, Source] = {}
    if not path.exists():
        return sources
    for number, line in enumerate(path.read_text(encoding="utf-8").splitlines(), 1):
        if not is_data_row(line):
            continue
        where = f"{path.name}:{number}"
        cells = split_row(line)
        if len(cells) != SOURCE_COLUMNS or not all(cells):
            resolve.errors.append(f"{where}: needs {SOURCE_COLUMNS} filled columns")
            continue
        name, title, url = cells
        prefix, _, rest = name.partition("/")
        if not rest or prefix not in resolve.fields:
            resolve.errors.append(f"{where}: term must be written as field/Term, got '{name}'")
            continue
        position = resolve(name, where)
        if position is None:
            continue
        if position in sources:
            resolve.errors.append(f"{where}: '{name}' already has a source")
            continue
        if not is_valid_url(url):
            resolve.errors.append(f"{where}: URL must be a valid https address, got '{url}'")
            continue
        sources[position] = Source(title, url)
    return sources


def load(root: Path = ROOT) -> Vocabulary:
    """Read and check the whole vocabulary."""
    errors: list[str] = []
    paths = sorted((root / "fields").glob("*.md"))
    terms = [term for path in paths for term in load_field(path, errors)]
    resolve = Resolver(terms, errors)
    links = load_links(root / "links.md", resolve)
    blueprints = load_blueprints(root / "blueprints.md", resolve)
    sources = load_sources(root / "sources.md", resolve)
    return Vocabulary(terms, links, blueprints, sources, errors)


# ---- Searching. assets/search.js does the same for the pages, and the tests compare the two.


def words(text: str) -> list[str]:
    """Return the lowercase words of a text, with a plural or verb s dropped."""
    found = re.findall(r"[a-z0-9]+", text.lower())
    return [re.sub(r"(?<=[a-z]{2}[^su\W])s$", "", word) for word in found]


def matches(query: str, word: str) -> bool:
    """Tell whether a query word and an entry word are the same or share a beginning."""
    return (
        query == word
        or (len(query) >= SHORTEST_PREFIX and word.startswith(query))
        or (len(word) > SHORTEST_PREFIX and query.startswith(word))
    )


def find(terms: list[Term], query: str, only_field: str | None = None) -> list[Term]:
    """Return the terms that fit a description, best first.

    A match counts by column (see WEIGHTS) and by how rare the word is across all terms.
    """
    wanted = [word for word in words(query) if word not in STOP_WORDS] or words(query)
    columns = [[(w, words(getattr(term, key))) for key, w in WEIGHTS.items()] for term in terms]
    scores = [0.0] * len(terms)
    for word in wanted:
        found = [
            max(weight if any(matches(word, w) for w in cell) else 0 for weight, cell in row)
            for row in columns
        ]
        rarity = math.log(1 + len(terms) / (1 + sum(map(bool, found))))
        scores = [score + hit * rarity for score, hit in zip(scores, found, strict=True)]

    phrase = query.lower().strip()
    ranked: list[tuple[float, Term]] = []
    for term, score in zip(terms, scores, strict=True):
        if not score or (only_field and only_field not in term.field):
            continue
        name = term.term.lower()
        bonus = BONUS_IN_NAME * (phrase in name) + BONUS_EXACT_NAME * (phrase == name)
        bonus += BONUS_IN_SAID * (phrase in term.said.lower())
        ranked.append((score + bonus, term))
    return [term for _, term in sorted(ranked, key=lambda pair: -pair[0])]


def idea_words(idea: str) -> list[str]:
    """Return the words that say what an idea is about, once each, in order."""
    kept = [word for word in words(idea) if word not in STOP_WORDS]
    return list(dict.fromkeys([word for word in kept if word not in GENERIC_WORDS] or kept))


def find_blueprint(blueprints: list[Blueprint], idea: str) -> Blueprint | None:
    """Return the blueprint that shares at least half of an idea's words, if any does."""
    wanted = idea_words(idea)

    def score(blueprint: Blueprint) -> int:
        have = words(f"{blueprint.name} {blueprint.also}")
        return sum(any(matches(query, word) for word in have) for query in wanted)

    best = max(blueprints, key=score, default=None)
    return best if best and score(best) and score(best) * 2 >= len(wanted) else None


def matches_closely(query: str, word: str) -> bool:
    """Tell whether two words are the same or differ only by a short ending, as rent and rental."""
    short, long = sorted((query, word), key=len)
    return short == long or (
        len(short) >= CLOSE_PREFIX
        and len(long) - len(short) <= CLOSE_ENDING
        and long[: len(short)] == short
    )


def draft_scores(terms: list[Term], wanted: list[str]) -> list[int]:
    """Score every term against an idea, weighing words as find() does but matching them closely.

    Scores are whole thousandths, so Python and JavaScript break ties the same way.
    """
    columns = [
        [(w, words(getattr(term, key))) for key, w in DRAFT_WEIGHTS.items()] for term in terms
    ]
    scores = [0.0] * len(terms)
    for word in wanted:
        found = [
            max(w if any(matches_closely(word, x) for x in cell) else 0 for w, cell in row)
            for row in columns
        ]
        rarity = math.log(1 + len(terms) / (1 + sum(map(bool, found))))
        scores = [score + hit * rarity for score, hit in zip(scores, found, strict=True)]
    return [math.floor(score * 1000 + 0.5) for score in scores]


def draft_seeds(terms: list[Term], scores: list[int]) -> list[int]:
    """Return the best matches, leaving out weak ones and fields the idea barely touches."""
    ranked = [p for p in sorted(range(len(terms)), key=lambda p: -scores[p]) if scores[p]]
    by_field: dict[str, list[int]] = {}
    for p in ranked:
        by_field.setdefault(terms[p].field, []).append(scores[p])
    strength = {name: sum(found[:3]) for name, found in by_field.items()}
    strongest = max(strength.values(), default=0)
    return [
        p
        for p in ranked
        if scores[p] >= scores[ranked[0]] * SEED_CUT
        and strength[terms[p].field] >= strongest * FIELD_CUT
    ][:SEEDS]


def draft_blueprint(terms: list[Term], links: list[Link], idea: str) -> Blueprint | None:
    """Build a blueprint from the terms that fit an idea and the terms linked to them.

    Returns None when too little fits to be useful.
    """
    scores = draft_scores(terms, idea_words(idea))
    total = {p: float(scores[p]) for p in draft_seeds(terms, scores)}
    reached = dict(total)
    for _ in range(LINK_STEPS):
        step: dict[int, float] = {}
        for link in links:
            for near, far in ((link.source, link.target), (link.target, link.source)):
                if near in reached and far not in total:
                    step[far] = step.get(far, 0.0) + reached[near] * LINK_SHARE
        total |= step
        reached = step
    order = sorted(total, key=lambda p: (-total[p], p))
    stages = [
        Stage(name, [p for p in order if stage_of(terms[p]) == name][:STAGE_SIZE])
        for name in STAGES
    ]
    stages = [stage for stage in stages if stage.terms]
    if sum(len(stage.terms) for stage in stages) < SMALLEST_DRAFT:
        return None
    return Blueprint(f"Draft: {' '.join(idea.split())}", stages=stages)


def stage_of(term: Term) -> str:
    """Return the draft stage a term belongs to."""
    whole = FIELD_STAGES.get(term.field, "Build")
    return FIELD_STAGES.get(f"{term.field}/{term.section}", whole)


# ---- Building the data file for the pages


def render(vocabulary: Vocabulary) -> str:
    """Return the contents of assets/terms.js, one record per line."""
    term_rows = []
    for position, term in enumerate(vocabulary.terms):
        row = asdict(term)
        if position in vocabulary.sources:
            row["source"] = asdict(vocabulary.sources[position])
        term_rows.append(row)
    tables = {
        "TERMS": term_rows,
        "LINKS": [[link.source, link.how, link.target] for link in vocabulary.links],
        "BLUEPRINTS": [asdict(blueprint) for blueprint in vocabulary.blueprints],
    }
    parts = ["// Generated by vocab.py build. Edit the .md files instead.\n"]
    for name, rows in tables.items():
        body = ",\n".join(json.dumps(row, ensure_ascii=False) for row in rows)
        parts.append(f"window.{name} = [\n{body}\n];\n")
    return "".join(parts)


# ---- Commands


def command_find(vocabulary: Vocabulary, args: argparse.Namespace) -> None:
    """Print the best matches for a description."""
    hits = find(vocabulary.terms, " ".join(args.query), args.field)[: args.n]
    if not hits:
        sys.exit("No match. Try other everyday words, or add the term to a file in fields/.")
    for term in hits:
        position = vocabulary.terms.index(term)
        source = vocabulary.sources.get(position)
        extra = f"\n  Source: {source.title} ({source.url})" if source else ""
        print(f"{term.term}  [{term.field}]\n  Means: {term.means}\n  Say:   {term.ask}{extra}\n")


def command_connect(vocabulary: Vocabulary, args: argparse.Namespace) -> None:
    """Print how the best match is linked to other terms."""
    terms = vocabulary.terms
    hits = find(terms, " ".join(args.query))
    if not hits:
        sys.exit("No match. Try other everyday words.")
    chosen = terms.index(hits[0])
    print(f"{hits[0].term}: {hits[0].means}")
    for link in vocabulary.links:
        if chosen in (link.source, link.target):
            print(f"  {terms[link.source].term} {link.how} {terms[link.target].term}")


def command_blueprint(vocabulary: Vocabulary, args: argparse.Namespace) -> None:
    """Print the blueprint that fits an idea, or list them all."""
    best = find_blueprint(vocabulary.blueprints, " ".join(args.query))
    if not best:
        best = draft_blueprint(vocabulary.terms, vocabulary.links, " ".join(args.query))
        if best:
            print("No ready blueprint fits, so this is a rough draft. Skip what doesn't apply.\n")
    if not best:
        print("Blueprints: " + ", ".join(blueprint.name for blueprint in vocabulary.blueprints))
        return
    print(best.name)
    for stage in best.stages:
        print(f"\n{stage.name}")
        for position in stage.terms:
            term = vocabulary.terms[position]
            print(f"  {term.term}: {term.means}")


def command_fields(vocabulary: Vocabulary, _args: argparse.Namespace) -> None:
    """Print how many terms each field has."""
    for name, count in sorted(Counter(term.field for term in vocabulary.terms).items()):
        print(f"{count:4}  {name}")
    print(f"{len(vocabulary.terms):4}  total")


def command_build(vocabulary: Vocabulary, _args: argparse.Namespace) -> None:
    """Stop on any problem, otherwise write assets/terms.js."""
    if vocabulary.errors:
        sys.exit("\n".join(vocabulary.errors))
    (ROOT / OUTPUT).write_text(render(vocabulary), encoding="utf-8")
    print(
        f"{len(vocabulary.terms)} entries, {len(vocabulary.links)} connections, "
        f"{len(vocabulary.blueprints)} blueprints and {len(vocabulary.sources)} sources "
        f"written to {OUTPUT.as_posix()}"
    )


def make_parser() -> argparse.ArgumentParser:
    """Describe the command line."""
    parser = argparse.ArgumentParser(
        description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter
    )
    commands = parser.add_subparsers(required=True)

    find_parser = commands.add_parser("find", help="look up a term by describing it")
    find_parser.add_argument("query", nargs="+")
    find_parser.add_argument("--field", help="search only fields whose name contains this")
    find_parser.add_argument("-n", type=int, default=8, help="how many results to show")
    find_parser.set_defaults(run=command_find)

    connect_parser = commands.add_parser("connect", help="show what a term is linked to")
    connect_parser.add_argument("query", nargs="+")
    connect_parser.set_defaults(run=command_connect)

    blueprint_parser = commands.add_parser("blueprint", help="show the terms for a project")
    blueprint_parser.add_argument("query", nargs="*")
    blueprint_parser.set_defaults(run=command_blueprint)

    commands.add_parser("fields", help="count the terms").set_defaults(run=command_fields)
    commands.add_parser("build", help="check and regenerate").set_defaults(run=command_build)
    return parser


def main() -> None:
    """Run the command given on the command line."""
    args = make_parser().parse_args()
    args.run(load(), args)


if __name__ == "__main__":
    main()
