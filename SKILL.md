---
name: build-vocab
description: Looks up or researches the exact professional term for something described vaguely, across tech, design, gaming, AI, AI video, image prompts, business, marketing, stocks, finance, law, health, education, property, HR, food, travel, science, media, hardware, and domains not yet covered in the tables. Use when the user describes a thing without its name ("the box that pops up"), asks what something is called, asks for vocabulary for a project, or gives a vague request that precise terms would clarify.
---

# Build vocabulary

The entries are tables in `fields/*.md` next to this file. Each has a term, its meaning, what people say without it, and a sentence to give Claude. The steps below are required. If you can't do one, say which and why.

1. For a project, follow `docs/finding-words.md`. Most projects start from a plain request; then look at the result and use exact words to fix what's wrong. Research the subject first only if it's unfamiliar, mistakes would be costly, or the user asks for vocabulary. When you do, don't skip steps 6 and 9 of "Research a subject": the coverage table and the check of the finished request.
2. On project or open-ended vocabulary requests, run two passes and then merge them into one answer:
   - **Repo pass:** run `python3.15 <this folder>/vocab.py fields`, then read the whole matching files in `fields/` instead of trusting a single search. For quick single-term lookups, run `python3.15 <this folder>/vocab.py find "<words>"` (add `--field gaming` to narrow it).
   - **Freehand pass:** independently of `fields/`, list the highest-impact specialist terms, mechanics, APIs, and settings you would pick with no repo instructions. Treat these strictly as candidates: run `python3.15 <this folder>/vocab.py known "<name>" "<name>"` to remove duplicates, and confirm every new one by opening an authoritative page (never rely on memory alone).
   - **Merge:** reconcile both passes into **one** final word list and **one** finished request (never two competing versions). Briefly note which kept words came from `fields/`, which came from freehand, and which freehand words were dropped as weak, redundant, or unconfirmed.
3. Never give a search result as the answer unless its meaning really fits. Wrong results often come without a weak match warning. Describe the cause of the problem rather than the feeling, read the matching file in `fields/`, and if the word isn't there, fetch it with "If it isn't here, fetch it" in `docs/finding-words.md`. If nothing can be confirmed, say so and describe the fix plainly, with a number. Never invent a word.
4. When coverage in `fields/` is thin or missing, research authoritative sources using the steps in `docs/finding-words.md`, confirm every definition and URL by opening the page, and label anything unconfirmed. Run `python3.15 <this folder>/vocab.py known "<name>" "<name>"` to see which names are already saved.
5. For "what is it called?", give the best term, a plain meaning and one example sentence. Mention a close alternative only if it could be the one they mean.
6. For a vague build request, keep the user's own words and ambition, and don't add limits they didn't ask for. Add a term only if it settles something the user cares about and wouldn't happen anyway. Then carry on with the work.
7. For a project vocabulary list, choose 10 to 20 terms from every field involved, grouped by the decision they help with.
8. To show how ideas relate, run `python3.15 <this folder>/vocab.py connect "<term>"`. When someone says what they want to build, run `python3.15 <this folder>/vocab.py blueprint "<idea>"`: if one fits, treat it as a private checklist to make better decisions, not a list of features. Start from what the person using it came to do, use only the items that change the result (skipping the rest without mentioning them), never show the terms, stages or planning to end users, handle what usually goes wrong, and choose sensible defaults. Don't make the project smaller or plainer than the user asked for.
9. End every answer that gives words for a project with the proof list from `docs/finding-words.md`: each word, whether it is saved here, confirmed or unconfirmed, the page you opened, and the sentence that explains it. Seeing a word in search results doesn't confirm it. Say how many pages you opened, even if it's none. Give one request, not several versions.

Do not save new terms to the repository unless the user asks. List any missing terms as "not in the vocabulary yet". Only if the user asks to save them, follow `docs/writing-entries.md` and run `python3.15 <this folder>/vocab.py build`.

After a project finishes, offer once to record which words helped, made no difference or made things worse in `docs/word-log.md`. Write to the log only if the user agrees.
