# Working on this repo

For any coding agent: Claude Code, Antigravity or another. Several may work here, so keep changes small and easy to merge.

## Where things live

- `fields/*.md`, `links.md`, `blueprints.md`: the content. Edit these.
- `terms.js`: generated. Never edit it by hand. On a merge conflict, merge the `.md` files, then run the build.
- `index.html`: the hologram. `list.html`: the plain page. Both use `search.js`.
- `vocab.py`: terminal search and build. Its `find()` and `search.js` score the same way, so change both together.
- `SKILL.md`: what an assistant reads when the repo is installed as a skill.

## Rules

1. Run `python3 vocab.py build` after any content change and commit `terms.js` with it. It must finish without errors.
2. Pull before you start. Use one branch per piece of work, named for the tool and topic, such as `antigravity/fashion-terms`.
3. Search before adding a term: `python3 vocab.py find "..."`. Don't add a second name for something already here.
4. No dependencies and no build tools. Both pages must open by double-clicking, offline.

5. The project is all rights reserved (see `LICENSE`). Don't add an open-source license, and don't copy in text, code or images from elsewhere.
6. Commit as the repo owner, using the owner's Git name and email. Never set an AI tool as author, and never add an AI co-author line, session link or "generated with" line.

## Writing entries

- **What it means:** under 12 words, no jargon.
- **What you might say:** the words of someone who doesn't know the term. Never repeat the term itself.
- **Say this to Claude:** one specific request that uses the term correctly, with a number or detail where it helps.
- **Connections:** the row must read as a true sentence, such as "Churn | lowers | LTV". Prefer links between different fields. Skip vague verbs like "relates to".
- **Accuracy:** if you aren't sure a definition is right, check a source or leave it out.
