# Search

Search has to turn "it charged twice" into Idempotency. It uses word matching, not AI, so it's instant and works offline.

1. **Split** the description into lowercase words and drop a final plural or verb s.
2. **Skip** common words such as "the", "without" and "make", unless nothing else is left.
3. **Match** each word against every column. A word also matches if one starts with the other, so "tax" finds "taxation". That counts for half at most, and less when the lengths differ more, so "soft" barely matches "software". British and American spellings, such as colour and color, also match and count for 0.6.
4. **Weigh** each match by column: name 5, what you might say 5, meaning 4, everyday phrases 2, example 1. Only the best column counts for each word.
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

Later that day the weak match warning began to consider how far the first result leads the second, and the list page began to show it. British and American spellings were added too. The unseen figures leave out one description that had been used as an example while tuning.

Weak match warning | Before | After
---|---|---
Wrong first results it flags, `holdout` | 10 of 22 | 12 of 22
Right first results it flags, `holdout` | 1 of 37 | 1 of 37
Wrong first results it flags, `tune` | 12 of 19 | 15 of 19
Right first results it flags, `tune` | 9 of 61 | 6 of 61

Many wrong results still come without a warning.

**Everyday synonyms were tried and removed.** About 60 groups, such as picture, image, photo and frame, put two more `tune` cases first but changed nothing on `holdout`: 37 of 59 first and 46 in the first five, with or without them. They also made the warning miss more wrong results on `tune`.

## Everyday search phrases (`phrases.md`)

On 29 December 2026 we added `phrases.md` with four handcrafted plain everyday search-box descriptions (4 to 10 words each, never using the term's own name) for every term across all 37 fields (1,414 rows, 5,656 phrases total). Phrases feed search only and are never displayed on the pages.

Earlier on the same day, the first 6 fields (265 rows) were tested in a slightly longer 5–12 word style, which kept weight 1 (`62/80` Top 1, `68/80` Top 5 on `tune`) because the other 31 fields had no phrases yet. On 96 new reviewer searches, those 6 fields rose from `18/48` to `24/48` first while the other fields stayed at `26/48`.

After expanding to all 37 fields and rewriting the first 6 fields in the plain 4–10 word style, weights 1 to 5 were re-tested on `tune` (80 cases, `holdout` not run):

Weight | Top 1 | Top 5
---|---|---
None (baseline) | 61/80 (76.2%) | 68/80 (85.0%)
1 | 66/80 (82.5%) | 72/80 (90.0%)
**2 (kept)** | **69/80 (86.2%)** | **75/80 (93.8%)**
3 | 69/80 (86.2%) | 75/80 (93.8%)
4 | 66/80 (82.5%) | 78/80 (97.5%)
5 | 64/80 (80.0%) | 78/80 (97.5%)

Weights 2 and 3 tied for the highest Top 1 (**69/80**) and Top 5 (**75/80**). Weight **2** is kept as the smaller, more conservative weight, keeping `phrases` clearly below `means` (4), `said` (5) and `term` (5).

## Limits

Search doesn't understand meaning. "My buyers vanish" won't find Churn, because no words match. For a project or a domain with thin coverage, read the matching files in `fields/` and follow [finding words](finding-words.md).
