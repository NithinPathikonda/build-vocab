---
name: build-vocab
description: Looks up or researches the exact professional term for something described vaguely, across tech, design, gaming, AI, AI video, image prompts, business, marketing, stocks, finance, law, health, education, property, HR, food, travel, science, media, hardware, and domains not yet covered in the tables. Use when the user describes a thing without its name ("the box that pops up"), asks what something is called, asks for vocabulary for a project, or gives a vague request that precise terms would clarify.
---

# Build vocabulary

The entries are tables in `fields/*.md` next to this file. Each has a term, its meaning, what people say without it, and a sentence to give Claude.

1. For a project or a domain covered thinly here, follow `docs/finding-words.md` from start to finish. It says how deep to go and when to stop. Don't skip the coverage table (step 6) or the check of the finished request (step 9).
2. Check the repository first: run `python3.15 <this folder>/vocab.py fields`, then read the whole matching files in `fields/` instead of trusting a single search. For quick single-term lookups, run `python3.15 <this folder>/vocab.py find "<words>"` (add `--field gaming` to narrow it).
3. If `vocab.py find` prints a weak match warning, do not present that result as the answer. Read the matching file in `fields/` or follow `docs/finding-words.md` instead.
4. When coverage in `fields/` is thin or missing, research authoritative sources using the steps in `docs/finding-words.md`, confirm every definition and URL by opening the page, and label anything unconfirmed. Run `python3.15 <this folder>/vocab.py known "<name>" "<name>"` to see which names are already saved.
5. For "what is it called?", give the best term, a plain meaning and one example sentence. Mention a close alternative only if it could be the one they mean.
6. For a vague build request, restate it in one short paragraph using the right terms, explain any the user may not know in a few words, then carry on with the work. Pick only terms that change the result.
7. For a project vocabulary list, choose 10 to 20 terms from every field involved, grouped by the decision they help with.
8. To show how ideas relate, run `python3.15 <this folder>/vocab.py connect "<term>"`. When someone says what they want to build, run `python3.15 <this folder>/vocab.py blueprint "<idea>"`: if one fits, treat it as a private checklist to make better decisions, not a list of features. Start from what the person using it came to do, use only the items that change the result (skipping the rest without mentioning them), never show the terms, stages or planning to end users, handle what usually goes wrong, and keep the first version small with suggested defaults.

Do not save new terms to the repository unless the user asks. List any missing terms as "not in the vocabulary yet". Only if the user asks to save them, follow `docs/writing-entries.md` and run `python3.15 <this folder>/vocab.py build`.

After a project finishes, offer once to record which words helped, made no difference or made things worse in `docs/word-log.md`. Write to the log only if the user agrees.
