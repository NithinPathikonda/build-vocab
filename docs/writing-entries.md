# Writing entries

Run `python3.15 vocab.py build` after every change. It names the file and line of anything wrong.

## Terms

Each row in `fields/*.md` has four columns:

Column | Standard | Example
---|---|---
Term | The name professionals use. Put a full name or abbreviation in brackets if people search for it. | Idempotency
What it means | Under 12 words, no jargon | Repeating has the same effect as once
What you might say without it | The words of someone who doesn't know the term, in quotes. Never use the term itself. | "it charged twice"
Say this to Claude | One specific request that uses the term correctly | Make the payment endpoint idempotent with an idempotency key.

The third column matters most, because it's how people find a word they don't know.

Before adding a term, search for it with `python3.15 vocab.py find "..."`. The same name may appear in two fields if it means different things, such as Token in AI and in crypto.

To add a field, create `fields/<name>.md` with one `#` title and at least one `##` section, then give it a color group in `GROUPS` in `assets/hologram.js`.

## Connections

Each row in `links.md` has to read as a true sentence, left to right:

```
Churn | lowers | LTV
```

- Prefer links between different fields. They're the ones people don't expect.
- Use a verb that says something: lowers, needs, is tested with. Avoid "relates to".
- If a name is used in two fields, write the field first: `ai-ml/Token`.
- Connect every new term to at least one other. A test checks this.
- Add each pair once, in one direction.

## Blueprints

A section in `blueprints.md` is one thing people build:

```
## Online store
Also: ecommerce, shop, sell products
- Decide: Target market; USP; Unit economics
- Catalog: PLP; PDP; Product variant
```

- **Also** lists other words people use for it, so search can find it.
- Use four to seven stages, in the order the work happens, with two to four terms each.
- Pick terms that change the result. A blueprint isn't a list of everything related.

## Demos

If seeing a term is quicker than reading about it, add a demo to `assets/demos.js`, or `assets/demos-more.js` for motion, photo, data and games, under `field/Term`. Keep it to a few lines, make it show only that idea, and use `var(--a)` for color.

## Sources

`sources.md` maps terms to verified reference links, one row per term:

```
field/Term | Source title | URL
backend-api/Idempotency | Idempotence | https://en.wikipedia.org/wiki/Idempotence
```

- Prefer the English Wikipedia article or official documentation for the exact concept.
- Open every link and confirm the meaning matches before adding it. Watch for words with multiple meanings, such as Token, Beta and Hook.
- If a verified source contradicts our definition, fix the definition in our own words. Never copy text.
- If no good source exists, leave the term out of `sources.md`.
- When using the Wikipedia API, request at most 20 titles per call, one request at a time, at least 1.5 seconds apart, and obey `Retry-After`.

## Everyday phrases (`phrases.md`)

`phrases.md` gives search extra everyday descriptions without showing them on the pages or editing `fields/`:

```
field/Term | phrase one; phrase two; phrase three; phrase four
```

- Write four plain search-box phrases per term (4 to 10 words each, no filler) using words a 12-year-old knows.
- Across the four phrases, use different main words and common everyday synonyms (such as money, cash and pay) so search covers more ways beginners describe the idea.
- Never include the term's own name or alias. `vocab.py build` rejects unknown terms, missing `field/` prefixes, duplicate rows, empty phrases, and own-name leaks.

## Accuracy

If you aren't sure a definition is right, check a reliable source or leave it out. Write everything in your own words. Health, legal and money entries explain vocabulary and never give advice.
