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

Limits: one model, one build per prompt, single-page builds, and AI judges. The list page's brief ("Copy as a brief") and looking up single terms were never tested. The line asking for a small first version was later removed from both briefs, so these scores belong to the earlier wording.

## Plain request against a vocabulary request

On 29 December 2026 the same tool built two browser horror games. One came from a detailed request that used exact words. The other came from a plain request: "Make a scary first-person game in the browser where something hunts you in a dark house. Find the key and escape." The vocabulary was not available for the plain one. **The plain request made the better game.**

A script played both games. It always knew where the key was.

Test | Vocabulary request | Plain request
---|---|---
Sprint straight through | Escaped 4 of 4, in about 10 seconds | Escaped 1 of 4, in 21 seconds
Walk straight through | Escaped 1 of 1 | Caught 2 of 2
Stand still | Caught | Caught
Hide for 35 seconds | Safe | Safe
Opening view | 86% nearly black | Readable

- **The tool already knew most of the ideas.** Without the vocabulary, the plain game still had the same four hunter states, a vision cone, noise, hiding rules and stamina.
- **The limits probably did harm.** The detailed request asked for a small prototype with plain shapes and no detailed art, and got one. It also forgot to limit sprinting.

Limits: one pair of games, one model, and a tester who knew which was which. The requests differed in more than vocabulary, so this doesn't measure the words alone.

Because of this, [finding words](finding-words.md) now starts most projects with a plain request and uses exact words to fix the result. The next section is the first try of that order.

## Fixing the plain game with exact words

On the same day, the plain game from the test above was fixed in two rounds. Each request named the problem, its cause and how to tell it was fixed. The words were telegraphing, grace period, headroom, smooth shading and organic modeling.

Problem | Plain game | After round 1 | After round 2
---|---|---|---
Caught right after taking the key | 0.4 and 4.3 seconds later | 5.3 seconds at the soonest, in 5 runs | 5.3 and 17.8 seconds later
Face missing from the jump scare | Top of the head cut off, or facing away | Face shown in 4 of 9 catches | Face shown in 6 of 6 catches, one of them very dark
Monster made of boxes | Boxes | Smooth, but like a striped egg with a beak | A clear skull with eyes, mouth and teeth

- **Round 1 looked finished but wasn't.** The monster was drawn backwards when it faced east or west, and was sometimes placed behind a wall. The plain game had both faults too. They only showed when the jump scare was tried in several positions.
- **Round 2 worked because each problem came with its cause and a clear test.** The words alone weren't enough.
- **Sources needed checking.** Round 1 cited two home pages that didn't explain the word. Round 2 marked "grace period" unconfirmed, although the page it opened gives a games meaning.
- **The game can still be won.** The script escaped 1 of 8 times in the plain game, 0 of 8 after round 1 and 2 of 8 after round 2. One plain run and one round 2 run got stuck at the key. These numbers are too small to compare difficulty.

Limits: one game, one model, few runs, and a tester who knew which version was which. No version was fixed with plain words for comparison, so this doesn't show that the exact words caused the improvement. No person has judged which version is scarier.

## What this means for future changes

- Don't add limits to a request that the owner didn't ask for.
- Never assume a brief helps without blind testing it against a plain request.
- Keep blueprint and list briefs framed as private checklists, not user-facing feature lists.
- Don't claim that the brief improves results until a larger test, with several builds per prompt, shows it.
- Judge every project before reading the averages.
