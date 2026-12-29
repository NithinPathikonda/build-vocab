# Architecture

The Markdown files are the only place content is written. Everything else reads from them.

```mermaid
flowchart LR
  F[fields/*.md] --> V[vocab.py]
  L[links.md] --> V
  E[phrases.md] --> V
  B[blueprints.md] --> V
  R[sources.md] --> V
  V -->|build| T[assets/terms.js]
  T --> H[index.html: hologram]
  T --> P[list.html: plain page]
  T --> Q[quiz.html: quiz]
  V -->|find, connect, blueprint| C[terminal and AI assistants]
  S[SKILL.md] --> C
```

## Files

Path | Job
---|---
`fields/*.md` | Terms, one file per field
`links.md` | Connections between terms
`phrases.md` | Everyday descriptions that only search uses
`blueprints.md` | Terms grouped by what you're building
`sources.md` | Verified reference links for terms
`vocab.py` | Reads, checks and searches the content, and writes `terms.js`
`assets/terms.js` | Generated data for the pages. Never edit it.
`assets/search.js` | Search for both pages
`index.html`, `assets/hologram.*` | The hologram
`list.html`, `assets/list.*` | The plain searchable page
`quiz.html`, `assets/quiz.*` | A quiz with streaks, two directions and a mode for missed terms. Progress stays in the browser
`assets/demos.js`, `assets/demos-more.js` | Small live demos shown on all three pages
`SKILL.md` | What an assistant reads when the repo is installed as a skill
`.agents/skills/extend-vocab/` | Skill for agents that work on this repo
`tests/` | Tests for the content, the search and the generated file

## Decisions

**Markdown tables, not a database or JSON.** Anyone can read and edit them on GitHub, and changes review well line by line.

**`terms.js` is committed.** Browsers block pages opened from disk from loading JSON, but they allow scripts. Committing the file means the pages work with a double-click and no build step. A test fails if it falls out of date.

**No runtime dependencies.** `vocab.py` uses only the Python standard library, and the pages load no libraries. Web fonts are optional and fall back to system fonts. Ruff, pre-commit and pytest are for development only.

**Two copies of the search.** The terminal needs Python and the pages need JavaScript. A test runs both on the same queries and fails if the rankings differ.

**Connections are sentences.** "Churn lowers LTV" teaches something that a plain line between two dots doesn't.
