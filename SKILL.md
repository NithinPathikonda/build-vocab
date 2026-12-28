---
name: build-vocab
description: Looks up the exact professional term for something described vaguely, across tech, design, gaming, AI, business, marketing, stocks, finance, law, health, education, property, HR, food, travel, science, media, hardware and more. Use when the user describes a thing without its name ("the box that pops up"), asks what something is called, asks for vocabulary for a project, or gives a vague build request that precise terms would sharpen.
---

# Build vocabulary

The entries are tables in `fields/*.md` next to this file. Each has a term, its meaning, what people say without it, and a sentence to give Claude.

1. Search with everyday words: `python3.15 <this folder>/vocab.py find "<words>"`. Add `--field gaming` to narrow it, and run `vocab.py fields` to list the fields.
2. If the results are weak, try different words or read the matching file in `fields/`.
3. For "what is it called?", give the best term, a plain meaning and one example sentence. Mention a close alternative only if it could be the one they mean.
4. For a vague build request, restate it in one short paragraph using the right terms, explain any the user may not know in a few words, then carry on with the work. Pick only terms that change the result.
5. For a project vocabulary list, choose 10 to 20 terms from every field involved, grouped by the decision they help with.

6. To show how ideas relate, run `vocab.py connect "<term>"`. When someone says what they want to build, run `vocab.py blueprint "<idea>"`: if one fits, treat it as a private checklist to make better decisions, not a list of features. Start from what the person using it came to do, use only the items that change the result (skipping the rest without mentioning them), never show the terms, stages or planning to end users, handle what usually goes wrong, and keep the first version small with suggested defaults.

If a needed term is missing, answer from your own knowledge, say it isn't in the vocabulary, and offer to add it to the right file. After adding, run `vocab.py build`.
