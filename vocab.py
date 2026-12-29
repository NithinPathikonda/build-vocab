#!/usr/bin/env python3
"""Search and build the vocabulary.

The Markdown tables in fields/, links.md, blueprints.md and sources.md are the only sources.
assets/terms.js is generated from them.

    python3.15 vocab.py find "box that pops up over the page"
    python3.15 vocab.py find "lag" --field gaming
    python3.15 vocab.py connect "churn"            what a term is linked to, and how
    python3.15 vocab.py blueprint "online store"   the terms for building something, by stage
    python3.15 vocab.py fields
    python3.15 vocab.py pack video-audio-photo 3d-motion-graphics
    python3.15 vocab.py known "vision cone" "FSM"  which of these names are already saved
    python3.15 vocab.py build                      check every entry, then regenerate terms.js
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

MIN_PYTHON = (3, 15)


def check_python_version(version: tuple[int, ...] = sys.version_info) -> None:
    """Exit with a clear message when run on Python older than 3.15."""
    if version < MIN_PYTHON:
        sys.exit("Build Vocab needs Python 3.15 or later. Run it with python3.15.")


check_python_version()

ROOT = Path(__file__).resolve().parent
OUTPUT = Path("assets") / "terms.js"

TERM_COLUMNS = 4
LINK_COLUMNS = 3
SOURCE_COLUMNS = 3
PHRASE_COLUMNS = 2
GENERAL_WORDS = frozenset(
    (
        "app application website web site online tool software platform page product project "
        "service system digital simple new build ai generated generator design plan planner "
        "local small public internal"
    ).split()
)
"""Words that say nothing about which project someone means. Same list as in assets/search.js."""

GENERAL_BLUEPRINT = "Something else"
"""The blueprint to offer when no other one fits."""
WEAK_MATCH_MESSAGE = (
    "Weak match. This may not be in the vocabulary. "
    "Read the matching file in fields/, or follow docs/finding-words.md."
)
NO_MATCH_MESSAGE = (
    "No match. Try other everyday words, read the matching file in fields/, "
    "or follow docs/finding-words.md."
)
SHORTEST_PREFIX = 3
"""A query word this long or longer also matches the start of a longer word."""

# Keep the weights, bonuses and stop words in step with assets/search.js.
WEIGHTS = {"term": 5, "said": 5, "means": 4, "phrases": 2, "ask": 1}
BONUS_IN_NAME = 30
BONUS_EXACT_NAME = 60
BONUS_IN_SAID = 20
PREFIX_FACTOR = 0.5
SPELLING_FACTOR = 0.6
COVERAGE_FLOOR = 0.5
WEAK_LOW_MARGIN = 0.35
WEAK_TIE_MARGIN = 0.1
SPELLING_GROUPS: tuple[tuple[str, ...], ...] = (
    ("color", "colour"),
    ("behavior", "behaviour"),
    ("favor", "favour"),
    ("center", "centre"),
    ("analyze", "analyse"),
    ("organize", "organise"),
    ("customize", "customise"),
    ("optimize", "optimise"),
    ("summarize", "summarise"),
    ("recognize", "recognise"),
    ("visualize", "visualise"),
    ("synchronize", "synchronise"),
    ("normalize", "normalise"),
    ("catalog", "catalogue"),
    ("defense", "defence"),
    ("license", "licence"),
    ("gray", "grey"),
    ("dialog", "dialogue"),
    ("canceled", "cancelled"),
    ("labeled", "labelled"),
)
STOP_WORDS = frozenset(
    (
        "a about across after again against all also always an and another any are around as at "
        "away be because been before being between both but by can could did do does doing done "
        "down during each either else ever every for from get had has have having here him his "
        "how i if in into is it its just let like make many me more most much must my need never "
        "no not now of off on once only or other our out own over people should since so some "
        "something still such than that the their them then there these they thing this those "
        "through to too under until up very want was we well were what when where which while "
        "who whom whose why will with within without would yet you your yours yourself"
    ).split()
)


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
    phrases: str = ""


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
    phrases: dict[int, str] = field(default_factory=dict)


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


def known_spellings(term: str) -> set[str]:
    """Return accepted spellings plus parenthetical aliases for `vocab.py known`.

    Kept separate from `spellings()` so `Resolver` stays strict on domain disambiguators.
    """
    aliases = {part.strip().lower() for part in re.findall(r"\(([^)]+)\)", term) if part.strip()}
    return spellings(term) | aliases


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


def phrase_contains_term(phrase: str, term_name: str) -> bool:
    """Tell whether a phrase contains any form of the term's own name."""
    low = phrase.lower()
    for name in sorted(spellings(term_name) | _term_aliases(term_name), key=len, reverse=True):
        if not name:
            continue
        left = r"(?<![a-z0-9])" if name[0].isalnum() else ""
        right = r"(?![a-z0-9])" if name[-1].isalnum() else ""
        if re.search(left + re.escape(name) + right, low):
            return True
    return False


_DOMAIN_DISAMBIGUATORS = frozenset({"price", "property", "company", "travel", "rooms", "auth"})


def _term_aliases(term_name: str) -> set[str]:
    """Return bracketed aliases/acronyms, skipping short domain disambiguators."""
    out: set[str] = set()
    for part in re.findall(r"\(([^)]+)\)", term_name):
        clean = part.strip().lower()
        if clean and clean not in _DOMAIN_DISAMBIGUATORS:
            out.add(clean)
    return out


def load_phrases(path: Path, resolve: Resolver) -> dict[int, str]:
    """Read phrases.md, checking field/Term names, duplicates, and own-name leaks."""
    phrases: dict[int, str] = {}
    if not path.exists():
        return phrases
    for number, line in enumerate(path.read_text(encoding="utf-8").splitlines(), 1):
        if not is_data_row(line):
            continue
        where = f"{path.name}:{number}"
        cells = split_row(line)
        if len(cells) != PHRASE_COLUMNS or not all(cells):
            resolve.errors.append(f"{where}: needs {PHRASE_COLUMNS} filled columns")
            continue
        name, raw_phrases = cells
        prefix, _, rest = name.partition("/")
        if not rest or prefix not in resolve.fields:
            resolve.errors.append(f"{where}: term must be written as field/Term, got '{name}'")
            continue
        position = resolve(name, where)
        if position is None:
            continue
        if position in phrases:
            resolve.errors.append(f"{where}: '{name}' already has phrases")
            continue
        parts = [part.strip() for part in raw_phrases.split(";")]
        if not parts or any(not part for part in parts):
            resolve.errors.append(f"{where}: phrases must be non-empty and separated by ';'")
            continue
        term_name = resolve.terms[position].term
        bad = [part for part in parts if phrase_contains_term(part, term_name)]
        if bad:
            resolve.errors.append(
                f"{where}: phrase for '{term_name}' contains its own name: '{bad[0]}'"
            )
            continue
        phrases[position] = "; ".join(parts)
    return phrases


def load(root: Path = ROOT) -> Vocabulary:
    """Read and check the whole vocabulary."""
    errors: list[str] = []
    paths = sorted((root / "fields").glob("*.md"))
    terms = [term for path in paths for term in load_field(path, errors)]
    resolve = Resolver(terms, errors)
    links = load_links(root / "links.md", resolve)
    blueprints = load_blueprints(root / "blueprints.md", resolve)
    sources = load_sources(root / "sources.md", resolve)
    phrases = load_phrases(root / "phrases.md", resolve)
    for position, text in phrases.items():
        t = terms[position]
        terms[position] = Term(
            t.term, t.means, t.said, t.ask, t.field, t.title, t.section, phrases=text
        )
    return Vocabulary(terms, links, blueprints, sources, errors, phrases=phrases)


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


def _build_spellings(groups: tuple[tuple[str, ...], ...]) -> dict[str, frozenset[str]]:
    """Map each normalized word to the other normalized words in its spelling groups."""
    mapping: dict[str, set[str]] = {}
    for group in groups:
        normalized = [words(item)[0] for item in group]
        group_set = set(normalized)
        for word in normalized:
            mapping.setdefault(word, set()).update(group_set - {word})
    return {word: frozenset(others) for word, others in mapping.items()}


SPELLINGS = _build_spellings(SPELLING_GROUPS)


def match_score(query: str, word: str) -> float:
    """Return 1.0 for an exact match, a scaled fraction for a prefix or spelling match, or 0.0."""
    if query == word:
        return 1.0
    best = 0.0
    if len(query) >= SHORTEST_PREFIX and word.startswith(query):
        best = PREFIX_FACTOR * (len(query) / len(word))
    elif len(word) > SHORTEST_PREFIX and query.startswith(word):
        best = PREFIX_FACTOR * (len(word) / len(query))
    others = SPELLINGS.get(query)
    if others and word in others and best < SPELLING_FACTOR:
        best = SPELLING_FACTOR
    return best


def rank_terms(
    terms: list[Term], query: str, only_field: str | None = None
) -> list[tuple[float, int, Term]]:
    """Return `(score, matched_words, term)` tuples for a description, best first."""
    wanted = [word for word in words(query) if word not in STOP_WORDS] or words(query)
    columns = [[(w, words(getattr(term, key))) for key, w in WEIGHTS.items()] for term in terms]
    scores = [0.0] * len(terms)
    matched = [0] * len(terms)
    for word in wanted:
        found = [
            max(
                (weight * max((match_score(word, w) for w in cell), default=0.0))
                for weight, cell in row
            )
            for row in columns
        ]
        rarity = math.log(1 + len(terms) / (1 + sum(map(bool, found))))
        scores = [score + hit * rarity for score, hit in zip(scores, found, strict=True)]
        matched = [count + bool(hit) for count, hit in zip(matched, found, strict=True)]

    phrase = query.lower().strip()
    ranked: list[tuple[float, int, Term]] = []
    for term, score, count in zip(terms, scores, matched, strict=True):
        if not score or (only_field and only_field not in term.field):
            continue
        base = (
            score * (COVERAGE_FLOOR + (1.0 - COVERAGE_FLOOR) * (count / len(wanted)))
            if len(wanted) > 1
            else score
        )
        name = term.term.lower()
        bonus = BONUS_IN_NAME * (phrase in name) + BONUS_EXACT_NAME * (phrase == name)
        bonus += BONUS_IN_SAID * (phrase in term.said.lower())
        ranked.append((base + bonus, count, term))
    return sorted(ranked, key=lambda pair: -pair[0])


def find(terms: list[Term], query: str, only_field: str | None = None) -> list[Term]:
    """Return the terms that fit a description, best first.

    A match counts by column (see WEIGHTS), exact vs partial quality, rarity, and coverage.
    """
    return [term for _, _, term in rank_terms(terms, query, only_field)]


def find_blueprint(blueprints: list[Blueprint], idea: str) -> Blueprint | None:
    """Return the blueprint that shares the most words with an idea.

    Sharing only a general word, such as "app", doesn't count as a fit.
    """
    wanted = {word for word in words(idea) if word not in STOP_WORDS}

    def score(blueprint: Blueprint) -> int:
        have = words(f"{blueprint.name} {blueprint.also}")
        shared = {query for query in wanted if any(matches(query, word) for word in have)}
        return len(shared - GENERAL_WORDS)

    best = max(blueprints, key=score, default=None)
    return best if best and score(best) else None


# ---- Building the data file for the pages


def render(vocabulary: Vocabulary) -> str:
    """Return the contents of assets/terms.js, one record per line."""
    term_rows = []
    for position, term in enumerate(vocabulary.terms):
        row = asdict(term)
        if not row["phrases"]:
            del row["phrases"]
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


def is_weak_match(
    query: str,
    term: Term,
    *,
    score: float | None = None,
    runner_up: float | None = None,
    matched: int | None = None,
) -> bool:
    """Tell whether a top match is too weak to trust without warning the user.

    Queries with fewer than two meaningful words are never flagged as weak. When scores
    for the top two matches are supplied, a low-coverage result with a decisive lead is
    kept quiet, while a half-or-less match that is nearly tied with #2 is flagged.
    """
    if matched is not None:
        wanted = [word for word in words(query) if word not in STOP_WORDS]
        total, hits = len(wanted), matched
    else:
        meaningful = {word for word in words(query) if word not in STOP_WORDS}
        total = len(meaningful)
        haystack = {word for key in WEIGHTS for word in words(getattr(term, key))}
        hits = sum(
            1 for query_word in meaningful if any(match_score(query_word, w) > 0 for w in haystack)
        )
    if total < 2:  # noqa: PLR2004
        return False
    low_cov = hits * 3 <= total
    if score is not None and score > 0 and runner_up is not None:
        margin = (score - runner_up) / score
        return (low_cov and margin < WEAK_LOW_MARGIN) or (
            hits * 2 <= total and margin < WEAK_TIE_MARGIN
        )
    return low_cov


def command_find(vocabulary: Vocabulary, args: argparse.Namespace) -> None:
    """Print the best matches for a description."""
    query = " ".join(args.query)
    ranked = rank_terms(vocabulary.terms, query, args.field)
    if not ranked:
        sys.exit(NO_MATCH_MESSAGE)
    top_score, top_matched, top_term = ranked[0]
    runner_up = ranked[1][0] if len(ranked) > 1 else 0.0
    if is_weak_match(query, top_term, score=top_score, runner_up=runner_up, matched=top_matched):
        print(f"{WEAK_MATCH_MESSAGE}\n")
    for _, _, term in ranked[: args.n]:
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
    names = ", ".join(blueprint.name for blueprint in vocabulary.blueprints)
    best = find_blueprint(vocabulary.blueprints, " ".join(args.query))
    if not best and args.query:
        print(f"No blueprint fits that idea, so here are the basics. Others: {names}\n")
        best = next((b for b in vocabulary.blueprints if b.name == GENERAL_BLUEPRINT), None)
    if not best:
        print(f"Blueprints: {names}")
        return
    print(best.name)
    for stage in best.stages:
        print(f"\n{stage.name}")
        for position in stage.terms:
            term = vocabulary.terms[position]
            print(f"  {term.term}: {term.means}")


PACK_INSTRUCTION = (
    "Use these words only where they make the request more exact. "
    "Explain any unfamiliar word briefly, do not force words in, "
    "and say clearly when a needed word is not in this list."
)


def format_pack(vocabulary: Vocabulary, field_names: list[str]) -> str:
    """Build a compact plain-text word list for pasting into a chat app."""
    valid = sorted({term.field for term in vocabulary.terms})
    unknown = [name for name in field_names if name not in valid]
    if unknown:
        bad = ", ".join(unknown)
        choices = ", ".join(valid)
        raise ValueError(f"Unknown field: {bad}. Valid fields: {choices}")

    seen: set[str] = set()
    lines = [PACK_INSTRUCTION]
    for name in field_names:
        if name in seen:
            continue
        seen.add(name)
        field_terms = [term for term in vocabulary.terms if term.field == name]
        lines.append(f"\n{field_terms[0].title}")
        current_section = ""
        for term in field_terms:
            if term.section != current_section:
                current_section = term.section
                lines.append(f"\n[{current_section}]")
            lines.append(f"- {term.term}: {term.means}")
    return "\n".join(lines)


def command_pack(vocabulary: Vocabulary, args: argparse.Namespace) -> None:
    """Print a compact word list for one or more fields."""
    try:
        print(format_pack(vocabulary, args.fields))
    except ValueError as error:
        sys.exit(str(error))


def find_known(terms: list[Term], name: str) -> list[Term]:
    """Return the terms saved under a name or bracketed alias, ignoring case and plurals."""
    wanted = words(name)
    return [
        term for term in terms if any(words(way) == wanted for way in known_spellings(term.term))
    ]


def command_known(vocabulary: Vocabulary, args: argparse.Namespace) -> None:
    """Print which of several names are already in the vocabulary."""
    for name in args.names:
        saved = find_known(vocabulary.terms, name)
        places = ", ".join(f"{term.field}/{term.term}" for term in saved)
        print(f"{name}: {places or 'not saved under this name'}")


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
        f"{len(vocabulary.blueprints)} blueprints, {len(vocabulary.sources)} sources "
        f"and {len(vocabulary.phrases)} phrase rows written to {OUTPUT.as_posix()}"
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

    pack_parser = commands.add_parser("pack", help="print a compact word list for chat apps")
    pack_parser.add_argument("fields", nargs="+", help="one or more field names")
    pack_parser.set_defaults(run=command_pack)

    known_parser = commands.add_parser("known", help="check which names are already saved")
    known_parser.add_argument("names", nargs="+", help="names, each in quotes")
    known_parser.set_defaults(run=command_known)

    commands.add_parser("fields", help="count the terms").set_defaults(run=command_fields)
    commands.add_parser("build", help="check and regenerate").set_defaults(run=command_build)
    return parser


def main() -> None:
    """Run the command given on the command line."""
    args = make_parser().parse_args()
    args.run(load(), args)


if __name__ == "__main__":
    main()
