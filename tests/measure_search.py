"""Measure how often vocab.find() puts the expected term first or in the top 5."""

from __future__ import annotations

import argparse
import json
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
if str(ROOT) not in sys.path:
    sys.path.insert(0, str(ROOT))

import vocab  # noqa: E402

CASES_PATH = Path(__file__).resolve().parent / "search_cases.json"
TOP_K = 5
MISS_LOOKAHEAD = 10


def measure_group(terms: list[vocab.Term], cases: list[dict[str, str]], group: str) -> None:
    """Print top-1, top-5 and miss details for one group of search cases."""
    selected = [case for case in cases if case["group"] == group]
    top1 = 0
    top5 = 0
    misses: list[str] = []

    for case in selected:
        query = case["query"]
        expected = case["expected"]
        hits = vocab.find(terms, query)
        keys = [f"{term.field}/{term.term}" for term in hits]
        rank = keys.index(expected) + 1 if expected in keys else None

        if rank == 1:
            top1 += 1
        if rank is not None and rank <= TOP_K:
            top5 += 1
        if rank != 1:
            if rank is not None and rank <= MISS_LOOKAHEAD:
                where = f"rank {rank}"
            else:
                where = "not in top 10"
            top3 = ", ".join(keys[:3]) if keys else "(no results)"
            misses.append(f'  - "{query}" -> expected {expected} ({where}); got: {top3}')

    total = len(selected)
    print(f"=== {group} ({total} cases) ===")
    print(f"  Top 1: {top1}/{total} ({100 * top1 / total:.1f}%)")
    print(f"  Top 5: {top5}/{total} ({100 * top5 / total:.1f}%)")
    print(f"  Misses ({len(misses)}):")
    for line in misses:
        print(line)


def main() -> None:
    """Run the search benchmark over tune and holdout groups."""
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument(
        "--group",
        choices=("tune", "holdout"),
        help="measure only one group (default: both)",
    )
    args = parser.parse_args()

    cases: list[dict[str, str]] = json.loads(CASES_PATH.read_text(encoding="utf-8"))
    terms = vocab.load().terms
    groups = (args.group,) if args.group else ("tune", "holdout")
    for idx, group in enumerate(groups):
        if idx:
            print()
        measure_group(terms, cases, group)


if __name__ == "__main__":
    main()
