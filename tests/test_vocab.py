"""Tests for reading, checking and searching the vocabulary."""

from __future__ import annotations

import json
import shutil
import subprocess
from pathlib import Path

import pytest

import vocab

HEADER = "Term | Meaning | Without it | Say this\n---|---|---|---\n"
LINK_HEADER = "Term | How it connects | Term\n---|---|---\n"
SOURCE_HEADER = "field/Term | Source title | URL\n---|---|---\n"

# Everyday descriptions and the term that must come first.
LOOKUPS = {
    "box that pops up over the page": "Modal",
    "it charged twice": "Idempotency",
    "dropdown I can type in": "Combobox",
    "hits feel weak": "Hit pause (hitstop)",
    "sell if it drops": "Stop-loss",
    "enemies get stuck": "Pathfinding",
    "blurry background": "Depth of field",
    "login with google": "OAuth",
    "AI makes things up": "Hallucination",
    "remind me before I forget": "Spaced repetition",
    "house loan": "Mortgage",
    "how do I get out of the contract": "Term and termination",
    "wait between flights": "Layover / stopover",
    "SEO": "SEO",
}

# Ideas without a ready blueprint, then two that have one and two with too little to go on.
IDEAS = [
    "recipe sharing app for families",
    "board game about trading",
    "budget planner for students",
    "rental apartment finder",
    "crypto wallet for beginners",
    "novel writing helper",
    "escape room puzzle game",
    "invoice generator for freelancers",
    "AI  resume screener",
    "plant watering reminder",
    "a clothing brand website",
    "meditation podcast app",
    "zzz",
    "",
]


@pytest.fixture(scope="module")
def real() -> vocab.Vocabulary:
    """Load the vocabulary in this repository."""
    return vocab.load()


@pytest.fixture
def root(tmp_path: Path) -> Path:
    """Make a tiny vocabulary with two fields that share a term name."""
    (tmp_path / "fields").mkdir()
    (tmp_path / "fields" / "web.md").write_text(
        f"# Web\n\n## Parts\n\n{HEADER}"
        'Modal | Box over the page | "a popup" | Use a modal.\n'
        'Token (auth) | Proof of login | "login thing" | Use a token.\n',
        encoding="utf-8",
    )
    (tmp_path / "fields" / "ai.md").write_text(
        f'# AI\n\n## Basics\n\n{HEADER}Token | Piece of text | "word bits" | Count tokens.\n',
        encoding="utf-8",
    )
    (tmp_path / "links.md").write_text(
        f"{LINK_HEADER}Modal | can show a | web/Token\n", encoding="utf-8"
    )
    (tmp_path / "blueprints.md").write_text(
        "## Login page\nAlso: sign in\n- Build: Modal; ai/Token\n", encoding="utf-8"
    )
    (tmp_path / "sources.md").write_text(
        f"{SOURCE_HEADER}web/Modal | Modal window | https://en.wikipedia.org/wiki/Modal_window\n",
        encoding="utf-8",
    )
    return tmp_path


def test_repository_is_valid(real: vocab.Vocabulary) -> None:
    assert real.errors == []


def test_generated_file_is_current(real: vocab.Vocabulary) -> None:
    assert (vocab.ROOT / vocab.OUTPUT).read_text(encoding="utf-8") == vocab.render(real)


def test_every_term_is_connected(real: vocab.Vocabulary) -> None:
    linked = {position for link in real.links for position in (link.source, link.target)}
    missing = [t.term for position, t in enumerate(real.terms) if position not in linked]
    assert missing == []


def test_small_vocabulary_loads(root: Path) -> None:
    loaded = vocab.load(root)
    assert loaded.errors == []
    assert [t.term for t in loaded.terms] == ["Token", "Modal", "Token (auth)"]
    assert loaded.links == [vocab.Link(1, "can show a", 2)]
    assert loaded.blueprints[0].stages == [vocab.Stage("Build", [1, 0])]
    assert loaded.sources == {
        1: vocab.Source("Modal window", "https://en.wikipedia.org/wiki/Modal_window")
    }
    rendered = vocab.render(loaded)
    assert (
        '"source": {"title": "Modal window", "url": "https://en.wikipedia.org/wiki/Modal_window"}'
        in rendered
    )


@pytest.mark.parametrize(
    ("row", "problem"),
    [
        ("Modal | lowers | Nothing", "'Nothing' is not in fields/"),
        ("Modal | lowers", "needs 3 filled columns"),
        ("Modal | is | Modal", "points to itself"),
        ("web/Token | is in a | Modal", "repeats an earlier link"),
    ],
)
def test_bad_links_are_reported(root: Path, row: str, problem: str) -> None:
    with (root / "links.md").open("a", encoding="utf-8") as file:
        file.write(row + "\n")
    errors = vocab.load(root).errors
    assert len(errors) == 1
    assert problem in errors[0]
    assert errors[0].startswith("links.md:4")


@pytest.mark.parametrize(
    ("row", "problem"),
    [
        ("web/Modal | Only two", "needs 3 filled columns"),
        ("Modal | Missing field | https://example.com/modal", "written as field/Term"),
        ("nope/Modal | Bad field | https://example.com/modal", "written as field/Term"),
        ("web/Missing | No term | https://example.com/missing", "'web/Missing' is not in fields/"),
        ("web/Modal | Duplicate | https://example.com/modal", "already has a source"),
        ("ai/Token | Bad scheme | http://example.com/token", "valid https address"),
        ("ai/Token | Space in url | https://example.com/a b", "valid https address"),
    ],
)
def test_bad_sources_are_reported(root: Path, row: str, problem: str) -> None:
    with (root / "sources.md").open("a", encoding="utf-8") as file:
        file.write(row + "\n")
    errors = vocab.load(root).errors
    assert len(errors) == 1
    assert problem in errors[0]
    assert errors[0].startswith("sources.md:4")


def test_bad_terms_are_reported(root: Path) -> None:
    with (root / "fields" / "ai.md").open("a", encoding="utf-8") as file:
        file.write("Agent | Works in a loop | missing the last column\n")
        file.write('Token | Again | "again" | Again.\n')
    errors = "\n".join(vocab.load(root).errors)
    assert "ai.md:8: needs 4 filled columns, found 3" in errors
    assert "ai.md:9: 'Token' is already in this file" in errors


def test_ambiguous_name_lists_the_choices() -> None:
    row = ("", "", "", "", "")
    terms = [vocab.Term("Hook", *row[:3], name, "", "") for name in ("marketing", "code")]
    errors: list[str] = []
    assert vocab.Resolver(terms, errors)("Hook", "links.md:1") is None
    assert "marketing/Hook, code/Hook" in errors[0]


@pytest.mark.parametrize(("query", "expected"), LOOKUPS.items())
def test_everyday_words_find_the_term(real: vocab.Vocabulary, query: str, expected: str) -> None:
    assert vocab.find(real.terms, query)[0].term == expected


def test_field_filter(real: vocab.Vocabulary) -> None:
    assert {t.field for t in vocab.find(real.terms, "lag", "gaming")} == {"gaming"}


def test_blueprint_lookup(real: vocab.Vocabulary) -> None:
    best = vocab.find_blueprint(real.blueprints, "a clothing brand website")
    assert best is not None
    assert best.name == "Online store"
    assert vocab.find_blueprint(real.blueprints, "zzz") is None


@pytest.mark.skipif(shutil.which("node") is None, reason="needs Node.js")
def test_pages_and_terminal_rank_the_same(real: vocab.Vocabulary) -> None:
    script = """
      const fs = require('fs'), window = {};
      for (const file of process.argv.slice(1, 3)) eval(fs.readFileSync(file, 'utf8'));
      const queries = JSON.parse(process.argv[3]);
      const top = (q) => window.searchTerms(q).slice(0, 10).map((t) => t.field + '/' + t.term);
      console.log(JSON.stringify(queries.map(top)));
    """
    files = [str(vocab.ROOT / "assets" / name) for name in ("terms.js", "search.js")]
    queries = list(LOOKUPS)
    result = subprocess.run(
        ["node", "-e", script, *files, json.dumps(queries)],
        capture_output=True,
        text=True,
        check=True,
    )
    expected = [[f"{t.field}/{t.term}" for t in vocab.find(real.terms, q)[:10]] for q in queries]
    assert json.loads(result.stdout) == expected


def test_draft_is_grouped_into_stages(real: vocab.Vocabulary) -> None:
    idea = "recipe sharing app for families"
    assert vocab.find_blueprint(real.blueprints, idea) is None
    draft = vocab.draft_blueprint(real.terms, real.links, idea)
    assert draft is not None
    assert draft.name == f"Draft: {idea}"
    assert "Recipe scaling" in {real.terms[p].term for s in draft.stages for p in s.terms}
    names = [stage.name for stage in draft.stages]
    assert names == [name for name in vocab.STAGES if name in names]
    assert all(0 < len(stage.terms) <= vocab.STAGE_SIZE for stage in draft.stages)
    assert vocab.draft_blueprint(real.terms, real.links, "zzz") is None


def test_draft_stages_name_real_fields(real: vocab.Vocabulary) -> None:
    known = {t.field for t in real.terms} | {f"{t.field}/{t.section}" for t in real.terms}
    assert set(vocab.FIELD_STAGES) <= known
    assert set(vocab.FIELD_STAGES.values()) <= set(vocab.STAGES)


@pytest.mark.skipif(shutil.which("node") is None, reason="needs Node.js")
def test_pages_and_terminal_draft_the_same(real: vocab.Vocabulary) -> None:
    script = """
      const fs = require('fs'), window = {};
      for (const file of process.argv.slice(1, 3)) eval(fs.readFileSync(file, 'utf8'));
      const both = (idea) => {
        const fit = window.searchTerms.blueprints(idea)[0], draft = window.searchTerms.draft(idea);
        return [fit ? fit.name : null, draft && { name: draft.name, stages: draft.stages }];
      };
      console.log(JSON.stringify(JSON.parse(process.argv[3]).map(both)));
    """
    files = [str(vocab.ROOT / "assets" / name) for name in ("terms.js", "search.js")]
    result = subprocess.run(
        ["node", "-e", script, *files, json.dumps(IDEAS)],
        capture_output=True,
        text=True,
        check=True,
    )
    expected = []
    for idea in IDEAS:
        fit = vocab.find_blueprint(real.blueprints, idea)
        draft = vocab.draft_blueprint(real.terms, real.links, idea)
        stages = [{"name": s.name, "terms": s.terms} for s in draft.stages] if draft else []
        expected.append(
            [fit.name if fit else None, {"name": draft.name, "stages": stages} if draft else None]
        )
    assert json.loads(result.stdout) == expected


@pytest.mark.skipif(shutil.which("node") is None, reason="needs Node.js")
def test_every_demo_belongs_to_a_term(real: vocab.Vocabulary) -> None:
    script = (
        "const window = {}; eval(require('fs').readFileSync(process.argv[1], 'utf8'));"
        "console.log(JSON.stringify(Object.keys(window.DEMOS)))"
    )
    result = subprocess.run(
        ["node", "-e", script, str(vocab.ROOT / "assets" / "demos.js")],
        capture_output=True,
        text=True,
        check=True,
    )
    assert set(json.loads(result.stdout)) <= {f"{t.field}/{t.term}" for t in real.terms}
