# Evaluation

We tested whether giving an AI a blueprint brief from Build Vocab produces better results than a plain request.

## First brief (failed)

In a blind test across 10 projects, the original "Copy the full brief" prompt performed worse than a plain request:

Prompt | Checklist score | Projects judged
---|---|---
Plain request | 71% | 10 of 10
Original blueprint brief | 58% | 10 of 10

**Why it failed:** the AI treated the blueprint as a visible list of features and put our professional terms and stages onto the page for visitors to see, instead of using them privately to guide design and engineering decisions.

## Rewritten brief (no proven gain)

We rewrote the brief to frame the blueprint as a private decision checklist: put what the visitor came to do first, skip irrelevant items silently, never show the terms, stages or planning to end users, handle common failures, and keep the first version small with sensible defaults.

It was tested on 10 new requests against a plain request and a generic "think like a professional" prompt. Two blind judges scored every project.

Prompt | Checklist score | Overall, out of 10 | Judges' first pick, of 20
---|---|---|---
Plain request | 75.0% | 6.2 | 3
Generic "think like a professional" prompt | 78.1% | 6.2 | 4
Rewritten blueprint brief | 75.2% | 6.6 | 13

- **It no longer does harm.** The first brief lost to a plain request on 9 of 10 projects. This one won 7 of 10 on the checklist.
- **It isn't proven to help.** The average is level with a plain request. The likely range of the difference runs from 22 points worse to 15 points better.
- **One failure decides the average.** Its online course page had a script error, loaded blank and scored 0. That is a real result, so it stays in. Across the other nine projects it averaged 84%, against 74% for the plain request.
- **Early numbers misled us.** With 8 projects judged it looked 9 points ahead. The crash was in the last two.

Limits: one model, one build per prompt, single-page builds, and AI judges. The list page's brief ("Copy as a brief") and looking up single terms were never tested.

## What this means for future changes

- Never assume a brief helps without blind testing it against a plain request.
- Keep blueprint and list briefs framed as private checklists, not user-facing feature lists.
- Don't claim that the brief improves results until a larger test, with several builds per prompt, shows it.
- Judge every project before reading the averages.
