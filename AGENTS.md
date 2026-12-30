# Instructions for AI assistants

For any AI that reads this repo: Claude Code, Antigravity, a chat app or another. First decide which job you have:

- **Using the vocabulary** to find words, or to plan, build or fix a project: follow the next section. Don't change this repo.
- **Changing this repo:** follow everything from "Working on this repo" down.

## Using the vocabulary: you must follow these steps

1. Read `SKILL.md`, then the part of `docs/finding-words.md` that fits the request. Its first table says which part. Don't work from memory or from this summary alone.
2. Look here first. Run `python3.15 vocab.py find "<cause in plain words>"` and read the matching file in `fields/`. If you can't run commands, read the files in `fields/` directly. Accept a word only if its meaning fits, even if it came first.
3. If the word isn't here, research it. Open the page that explains it and copy the sentence. Never invent a word, a link or a quote.
4. Keep the user's own words and ambition. Give one finished request, not several versions.
5. End project answers with the proof list from `docs/finding-words.md`. Mark anything you didn't confirm as **Unconfirmed**, and say how many pages you opened.
6. If the user asked to see the words first, stop there and wait before you build anything.
7. Save new words only if the user asks. Otherwise list them as "not in the vocabulary yet".

If you can't do a step, say which one and why. Don't skip it silently.

## Working on this repo

Several assistants may work here, so keep changes small and easy to merge.

## Where things live

- `fields/*.md`, `links.md`, `blueprints.md`, `sources.md`, `phrases.md`: the content. Edit these.
- `assets/terms.js`: generated. Never edit it by hand. On a merge conflict, merge the `.md` files, then run the build.
- `index.html`: the hologram. `list.html`: the plain page. `quiz.html`: the quiz. Their code is in `assets/`, the first two share `assets/search.js`, and all three use the demos in `assets/demos.js` (web and design) and `assets/demos-more.js` (motion, photo, data and games).
- `vocab.py`: terminal search and build. Its `find()` and `assets/search.js` score the same way, so change both together.
- `docs/`: how everything works. Update it when behavior changes. Follow `docs/finding-words.md` when a project needs vocabulary outside or beyond `fields/`.
- `SKILL.md`: what an assistant reads when the repo is installed as a skill.

## Rules

1. Run `python3.15 vocab.py build` after any content change and commit `assets/terms.js` with it. Then run `pre-commit run --all-files` and `pytest`. All must pass.
2. Pull before you start. Use one branch per piece of work, named for the tool and topic, such as `antigravity/fashion-terms`.
3. Search before adding a term: `python3.15 vocab.py find "..."`. Don't add a second name for something already here.
4. No runtime dependencies. Both pages must open by double-clicking, offline. Development tools are listed in `pyproject.toml`.
5. The project is all rights reserved (see `LICENSE`). Don't add an open-source license, and don't copy in text, code or images from elsewhere.
6. Write scoped Conventional Commits with a body that says why, as described in `docs/development.md`.
7. Commit as the repo owner, using the owner's Git name and email. Never set an AI tool as author, and never add an AI co-author line, session link or "generated with" line.

## Writing entries

Follow `docs/writing-entries.md`. In short: plain meanings under 12 words, search phrases a beginner would say, and connections that read as true sentences. If you can't confirm a definition, leave it out.
