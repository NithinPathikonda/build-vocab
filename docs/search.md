# Search

Search has to turn "it charged twice" into Idempotency. It uses word matching, not AI, so it's instant and works offline.

1. **Split** the description into lowercase words and drop a final plural or verb s.
2. **Skip** common words such as "the", "without" and "make", unless nothing else is left.
3. **Match** each word against every column. A word also matches if one starts with the other, so "tax" finds "taxation". That counts for half at most, and less when the lengths differ more, so "soft" barely matches "software". Everyday synonyms and UK/US spellings (such as picture/image/photo/frame and colour/color) also match, counting for `0.6` — less than an exact word.
4. **Weigh** each match by column: name 5, what you might say 5, meaning 4, example 1. Only the best column counts for each word.
5. **Boost** rare words. A word found in 3 entries says more than one found in 300.
6. **Favor** entries that match more of the description. An entry matching every word keeps its full score, and one matching few words loses up to half.
7. **Add a bonus** if the whole phrase appears in the name or in what you might say.
8. **Warn** when the first result looks shaky. For queries with at least 2 meaningful words, both the terminal and `list.html` show a **Weak match** notice if either:
   - the first result matches at most one third of the query words and does not lead #2 by at least 35%, or
   - the first result matches at most half of the query words and is within 10% of #2.

The code is `rank_terms()`, `find()` and `is_weak_match()` in `vocab.py`, and `rankTerms()`, `searchTerms()` and `isWeakMatch()` in `assets/search.js`. Change both together, because the tests compare them.

## When a search misses

Usually the content needs fixing, not the code. Change what you might say in that entry to the words that failed, then add the phrase to `LOOKUPS` in `tests/test_vocab.py` so it keeps working.

## Measure it

```bash
python3.15 tests/measure_search.py
```

The cases in `tests/search_cases.json` have two groups. Use `tune` to find and fix problems. Use `holdout` only to check the finished change: don't read its misses to decide what to change. Once you have, move those cases to `tune` and write new ones, choosing terms at random and describing each from its name alone.

On 29 December 2026 the ranking was rebuilt. On 60 new descriptions, the right term came first 37 times, up from 27, and in the first five 46 times, up from 43. No term that was first before lost its place. An earlier claim of 22 out of 40, up from 15, came from cases that had been studied while tuning, so it doesn't count as unseen.

Later on 29 December 2026, everyday synonyms and the margin-aware weak match warning were added (measured on `tune` only, 80 cases; `holdout` was not run):

- Top 1: **63/80 (78.8%)**, up from **61/80 (76.2%)**; none of the 61 first-place cases lost its place.
- Top 5: **70/80 (87.5%)**, up from **68/80 (85.0%)**.
- Weak match warning: flagged **12/17 (70.6%)** wrong first results (up from **12/19, 63.2%**; the old rule flagged **11/17, 64.7%** on the new ranking) and **6/63 (9.5%)** right first results (down from **9/61, 14.8%**; the old rule flagged **10/63, 15.9%** on the new ranking).
- `list.html` now displays the same weak match warning banner as the terminal.

## Limits

Search still relies on word and synonym overlap rather than full meaning. "My buyers vanish" won't find Churn, because no words or synonyms overlap. For a project or a domain with thin coverage, read the matching files in `fields/` and follow [finding words](finding-words.md).
