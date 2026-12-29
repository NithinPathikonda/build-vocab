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


def test_old_python_exits_with_clear_message() -> None:
    expected = "Build Vocab needs Python 3.15 or later. Run it with python3.15."
    with pytest.raises(SystemExit) as exc:
        vocab.check_python_version((3, 9))
    assert str(exc.value) == expected
    vocab.check_python_version((3, 15))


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


def test_bad_phrases_are_reported(root: Path) -> None:
    header = "field/Term | Everyday phrases\n---|---\n"
    cases = [
        ("web/Modal | one; two", "already has phrases"),
        ("web/Missing | some phrase here", "'web/Missing' is not in fields/"),
        ("Token | some phrase here", "written as field/Term"),
        ("web/Token |", "needs 2 filled columns"),
        ("ai/Token | good phrase; ", "non-empty and separated by ';'"),
        ("web/Token | this token proves my login", "contains its own name"),
    ]
    for row, problem in cases:
        (root / "phrases.md").write_text(
            f"{header}web/Modal | pops over the page until closed\n{row}\n",
            encoding="utf-8",
        )
        errors = vocab.load(root).errors
        assert len(errors) == 1, (row, errors)
        assert problem in errors[0], (row, errors)
        assert errors[0].startswith("phrases.md:4")


def test_phrases_load_and_render_only_when_present(root: Path) -> None:
    (root / "phrases.md").write_text(
        "field/Term | Everyday phrases\n---|---\n"
        "web/Modal | blocks clicks behind the dialog box; dimmed screen waiting for my choice\n",
        encoding="utf-8",
    )
    loaded = vocab.load(root)
    assert loaded.errors == []
    rendered = vocab.render(loaded)
    assert (
        '"phrases": "blocks clicks behind the dialog box; dimmed screen waiting for my choice"'
        in rendered
    )
    assert loaded.terms[0].phrases == ""
    assert vocab.find(loaded.terms, "dimmed screen waiting for my choice")[0].term == "Modal"


def test_six_fields_each_have_four_phrases(real: vocab.Vocabulary) -> None:
    target = {
        "gaming",
        "web-frontend",
        "finance-accounting",
        "law-contracts",
        "video-audio-photo",
        "product-project",
    }
    for term in real.terms:
        if term.field in target:
            parts = [p.strip() for p in term.phrases.split(";") if p.strip()]
            assert len(parts) == 4, f"{term.field}/{term.term} has {len(parts)} phrases"
            for part in parts:
                assert 5 <= len(part.split()) <= 12, f"{term.field}/{term.term}: {part!r}"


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


@pytest.mark.parametrize(
    ("name", "expected"),
    [
        ("pathfinding", ["gaming/Pathfinding"]),
        ("Finite State Machines", ["gaming/Finite state machine"]),
        ("hurtbox", ["gaming/Hitbox / hurtbox"]),
        ("juice", ["gaming/Game feel (juice)"]),
        ("hitstop", ["gaming/Hit pause (hitstop)"]),
        ("FPS", ["gaming/Frame rate (FPS)"]),
        ("a11y", ["design-ui-ux/Accessibility (a11y)"]),
        ("path", []),
        ("vision", []),
    ],
)
def test_known_names(real: vocab.Vocabulary, name: str, expected: list[str]) -> None:
    assert [f"{t.field}/{t.term}" for t in vocab.find_known(real.terms, name)] == expected


def test_field_filter(real: vocab.Vocabulary) -> None:
    assert {t.field for t in vocab.find(real.terms, "lag", "gaming")} == {"gaming"}


def test_weak_match_warning(real: vocab.Vocabulary, capsys: pytest.CaptureFixture[str]) -> None:
    args = vocab.make_parser().parse_args(["find", "farming", "irrigation", "planner"])
    vocab.command_find(real, args)
    out = capsys.readouterr().out
    assert out.startswith(vocab.WEAK_MATCH_MESSAGE)
    assert "Site plan" in out

    args_good = vocab.make_parser().parse_args(["find", "it", "charged", "twice"])
    vocab.command_find(real, args_good)
    out_good = capsys.readouterr().out
    assert vocab.WEAK_MATCH_MESSAGE not in out_good
    assert out_good.startswith("Idempotency")

    seo = vocab.find(real.terms, "SEO")[0]
    assert not vocab.is_weak_match("SEO", seo)

    args_miss = vocab.make_parser().parse_args(["find", "zzzyyyxxx"])
    with pytest.raises(SystemExit, match=r"docs/finding-words\.md"):
        vocab.command_find(real, args_miss)


def test_pack_output(real: vocab.Vocabulary, capsys: pytest.CaptureFixture[str]) -> None:
    packed = vocab.format_pack(
        real, ["video-audio-photo", "3d-motion-graphics", "video-audio-photo"]
    )
    assert packed.startswith(vocab.PACK_INSTRUCTION)
    assert "Video, audio, photo and image prompts" in packed
    assert "3D, animation and motion" in packed
    assert packed.count("\nVideo, audio, photo and image prompts\n") == 1
    assert "[Camera and photo]" in packed
    assert "- Aspect ratio: Width compared to height" in packed
    assert "https://" not in packed
    assert "Say:" not in packed

    args_bad = vocab.make_parser().parse_args(["pack", "no-such-field"])
    with pytest.raises(SystemExit, match=r"Unknown field: no-such-field\. Valid fields:"):
        vocab.command_pack(real, args_bad)
    try:
        vocab.format_pack(real, ["no-such-field"])
    except ValueError as error:
        assert "video-audio-photo" in str(error)
        assert "backend-api" in str(error)

    args_ok = vocab.make_parser().parse_args(["pack", "video-audio-photo"])
    vocab.command_pack(real, args_ok)
    assert "- Aspect ratio: Width compared to height" in capsys.readouterr().out


def test_blueprint_lookup(real: vocab.Vocabulary) -> None:
    best = vocab.find_blueprint(real.blueprints, "a clothing brand website")
    assert best is not None
    assert best.name == "Online store"
    assert vocab.find_blueprint(real.blueprints, "zzz") is None
    assert vocab.GENERAL_BLUEPRINT in {blueprint.name for blueprint in real.blueprints}


def test_exact_match_beats_prefix_match() -> None:
    assert vocab.match_score("soft", "soft") == 1.0
    assert 0.0 < vocab.match_score("soft", "software") < 0.5
    assert vocab.match_score("soft", "hard") == 0.0
    assert vocab.match_score("ai", "air") == 0.0


def test_other_spelling_scores_less_than_exact(real: vocab.Vocabulary) -> None:
    assert 0.0 < vocab.match_score("colour", "color") < 1.0
    assert vocab.find(real.terms, "colour palette")[0].term == "Color palette"


def test_weak_match_warning_shows_with_one_result(
    real: vocab.Vocabulary, capsys: pytest.CaptureFixture[str]
) -> None:
    args = vocab.make_parser().parse_args(["find", "farming irrigation planner", "-n", "1"])
    vocab.command_find(real, args)
    assert capsys.readouterr().out.startswith("Weak match.")


def test_weak_match_uses_margin_and_parity(real: vocab.Vocabulary) -> None:
    args = vocab.make_parser().parse_args(["find", "farming", "irrigation", "planner"])
    ranked = vocab.rank_terms(real.terms, "farming irrigation planner")
    assert vocab.is_weak_match(
        "farming irrigation planner",
        ranked[0][2],
        score=ranked[0][0],
        runner_up=ranked[1][0] if len(ranked) > 1 else 0.0,
    )
    assert args.n == 8

    # High margin keeps a low-coverage right match quiet, while a near tie flags it.
    drawdown = vocab.find(real.terms, "largest peak-to-trough drop in my account value")[0]
    assert not vocab.is_weak_match(
        "largest peak-to-trough drop in my account value", drawdown, score=10.0, runner_up=4.0
    )
    assert vocab.is_weak_match(
        "largest peak-to-trough drop in my account value", drawdown, score=10.0, runner_up=9.5
    )


@pytest.mark.skipif(shutil.which("node") is None, reason="needs Node.js")
def test_pages_and_terminal_rank_the_same(real: vocab.Vocabulary) -> None:
    script = """
      const fs = require('fs'), window = {};
      for (const file of process.argv.slice(1, 3)) eval(fs.readFileSync(file, 'utf8'));
      const queries = JSON.parse(process.argv[3]);
      const out = (q) => {
        const r = window.searchTerms.rank(q);
        return {
          top: r.terms.slice(0, 10).map((t) => t.field + '/' + t.term),
          weak: r.weak,
        };
      };
      console.log(JSON.stringify(queries.map(out)));
    """
    files = [str(vocab.ROOT / "assets" / name) for name in ("terms.js", "search.js")]
    queries = [
        *LOOKUPS,
        "soft dark shading tucked inside corners",
        "two-way live connection for instant updates",
        "cut off the AI voice when I start talking",
        "change colors everywhere from one place",
        "How many pictures play each second",
        "colour palette",
        "farming irrigation planner",
        "largest peak-to-trough drop in my account value",
        "shuffle different problem types during study sessions",
        "track the exact same participants across many years",
    ]
    result = subprocess.run(
        ["node", "-e", script, *files, json.dumps(queries)],
        capture_output=True,
        text=True,
        check=True,
    )
    expected = []
    for q in queries:
        ranked = vocab.rank_terms(real.terms, q)
        expected.append(
            {
                "top": [f"{t.field}/{t.term}" for _, _, t in ranked[:10]],
                "weak": bool(
                    ranked
                    and vocab.is_weak_match(
                        q,
                        ranked[0][2],
                        score=ranked[0][0],
                        runner_up=ranked[1][0] if len(ranked) > 1 else 0.0,
                        matched=ranked[0][1],
                    )
                ),
            }
        )
    assert json.loads(result.stdout) == expected


IDEAS = (
    "clothing brand website",
    "dog walking app",
    "weather app",
    "chatbot for my pdf files",
    "browser game",
    "app to learn spanish",
    "budget tracker",
    "restaurant website",
    "sell handmade jewelry online",
    "ai generated short movie",
    "farming irrigation planner",
    "game design for a horror game",
    "designer portfolio",
    "local interview practice page",
    "small weather app",
    "public weather map",
    "internal note tool",
    "local business website",
)


@pytest.mark.skipif(shutil.which("node") is None, reason="needs Node.js")
def test_pages_and_terminal_pick_the_same_blueprint(real: vocab.Vocabulary) -> None:
    script = """
      const fs = require('fs'), window = {};
      for (const file of process.argv.slice(1, 3)) eval(fs.readFileSync(file, 'utf8'));
      const pick = (q) => (window.searchTerms.blueprints(q)[0] || { name: null }).name;
      console.log(JSON.stringify(JSON.parse(process.argv[3]).map(pick)));
    """
    files = [str(vocab.ROOT / "assets" / name) for name in ("terms.js", "search.js")]
    result = subprocess.run(
        ["node", "-e", script, *files, json.dumps(IDEAS)],
        capture_output=True,
        text=True,
        check=True,
    )
    best = [vocab.find_blueprint(real.blueprints, idea) for idea in IDEAS]
    picked = dict(zip(IDEAS, [b.name if b else None for b in best], strict=True))
    assert json.loads(result.stdout) == list(picked.values())
    assert picked["dog walking app"] is None, "a general word such as 'app' isn't a fit"
    assert picked["farming irrigation planner"] is None
    assert picked["local interview practice page"] is None
    assert picked["small weather app"] is None
    assert picked["public weather map"] is None
    assert picked["internal note tool"] is None
    assert picked["local business website"] == "Local business website"
    assert picked["ai generated short movie"] == "AI short film"
    assert picked["game design for a horror game"] is not None
    assert picked["designer portfolio"] is not None


@pytest.mark.skipif(shutil.which("node") is None, reason="needs Node.js")
def test_every_demo_belongs_to_a_term(real: vocab.Vocabulary) -> None:
    script = (
        "const window = {};"
        "for (const f of process.argv.slice(1)) eval(require('fs').readFileSync(f, 'utf8'));"
        "console.log(JSON.stringify(Object.keys(window.DEMOS)))"
    )
    files = [str(vocab.ROOT / "assets" / name) for name in ("demos.js", "demos-more.js")]
    result = subprocess.run(
        ["node", "-e", script, *files],
        capture_output=True,
        text=True,
        check=True,
    )
    assert set(json.loads(result.stdout)) <= {f"{t.field}/{t.term}" for t in real.terms}
