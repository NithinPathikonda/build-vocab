# Evaluation

We tested whether giving an AI a blueprint brief from Build Vocab produces better results than a plain request.

## First brief (failed)

In a blind test across 10 projects, the original "Copy the full brief" prompt performed worse than a plain request:

Prompt | Checklist score | Projects judged
---|---|---
Plain request | 71% | 10 of 10
Original blueprint brief | 58% | 10 of 10

**Why it failed:** the AI treated the blueprint as a visible list of features and put our professional terms and stages onto the page for visitors to see, instead of using them privately to guide design and engineering decisions.

## Rewritten brief (promising, incomplete)

We rewrote the brief to frame the blueprint as a private decision checklist: put what the visitor came to do first, skip irrelevant items silently, never show the terms, stages or planning to end users, handle common failure modes, and keep the first version small with sensible defaults.

The rewritten brief was tested on a new set of requests alongside a plain request and a generic "think like a professional" prompt. The run was stopped early with 8 of 10 projects judged, so these numbers are **promising, not proven**:

Prompt | Checklist score | Projects judged
---|---|---
Plain request | 74% | 8 of 10
Generic "think like a professional" prompt | 79% | 8 of 10
Rewritten blueprint brief | 84% | 8 of 10

Each project was meant to be judged twice. Only 15 of the 20 judgings finished.

The list page's brief ("Copy as a brief") was never tested; it was updated to follow the same private-checklist framing.

## What this means for future changes

- Never assume a brief helps without blind testing it against a plain request.
- Keep blueprint and list briefs framed as private checklists, not user-facing feature lists.
- Finish a full 10-of-10 (or larger) blind run before treating the rewritten brief's advantage as proven.
