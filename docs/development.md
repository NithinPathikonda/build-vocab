# Development

## Set up

You need Python 3.15 or later. Node.js is optional, and lets the test that compares the two searches run.

```bash
python3.15 -m venv .venv && source .venv/bin/activate
```

```bash
pip install --upgrade pip && pip install --group dev
```

```bash
pre-commit install
```

## Check your work

```bash
pre-commit run --all-files
```

```bash
pytest
```

The hooks run on every commit: Ruff lints and formats Python, Prettier formats the pages, and the vocabulary is checked and rebuilt. If a hook changes a file, add it and commit again. GitHub runs the same checks on every push to `main` and every pull request.

## Commit messages

Commits follow [Conventional Commits](https://www.conventionalcommits.org), and a hook checks them. The scope is required.

```
feat(links): connect every education term

Learning terms had no path to the rest of the map. Most new links go to
product and gaming, where the same ideas have other names.
```

Type | Use it for
---|---
`feat` | New content or behavior
`fix` | A wrong entry or a bug
`docs` | Documentation only
`refactor` | Code changes that don't change behavior
`test` | Tests only
`style` | Formatting only
`perf` | Faster, same behavior
`build`, `ci`, `chore` | Tools, GitHub checks, housekeeping

Scopes: `terms`, `links`, `blueprints`, `sources`, `cli`, `search`, `hologram`, `list`, `quiz`, `demos`, `skill`, `docs`, `ci`, `deps`, `repo`.

- Write the first line as an instruction, up to 72 characters, with no full stop.
- Use the body to say why, and what someone should know before changing it again.
- Keep one kind of change in each commit.
- Commit as the repo owner. Don't add AI co-author lines.
