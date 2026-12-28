# Search

Search has to turn "it charged twice" into Idempotency. It uses word matching, not AI, so it's instant and works offline.

1. **Split** the description into lowercase words and drop a final plural or verb s.
2. **Skip** common words such as "the" and "make", unless nothing else is left.
3. **Match** each word against every column. Words also match if one starts with the other, so "bounce" finds "bounces".
4. **Weigh** each match by column: name 6, what you might say 5, meaning 3, example 1. Only the best column counts for each word.
5. **Boost** rare words. A word found in 3 entries says more than one found in 300.
6. **Add a bonus** if the whole phrase appears in the name or in what you might say.

The code is `find()` in `vocab.py` and `searchTerms()` in `assets/search.js`. Change both together, because the tests compare them.

## When a search misses

Usually the content needs fixing, not the code. Change what you might say in that entry to the words that failed, then add the phrase to `LOOKUPS` in `tests/test_vocab.py` so it keeps working.

## Limits

Search doesn't understand meaning. "My buyers vanish" won't find Churn, because no words match. For a project or a domain with thin coverage, read the matching files in `fields/` and follow [finding words](finding-words.md).
