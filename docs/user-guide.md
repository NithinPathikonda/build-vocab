# User guide

Build Vocab helps you when you know what you want but not what it's called. It finds the professional word, so you can tell an AI exactly what to make or fix. It works for any subject: if the word isn't saved here, the workflow finds it in trusted sources.

Using it needs the owner's permission. See [LICENSE](../LICENSE).

## The short version

1. Ask your AI tool for what you want, in your own words.
2. Try the result and note what feels wrong.
3. Ask Build Vocab for the exact words that describe those problems.
4. Send the fix, then check it from several positions or with several inputs.

You don't need to know any special words before you start.

## Set it up once

### Claude Code and Google Antigravity

Install [Python 3.15](https://www.python.org/downloads/) or later. If you have [uv](https://docs.astral.sh/uv/), this does it:

```bash
uv python install 3.15
```

Then install the skill for the tool you use. Skip this if the folder is already there.

```bash
git clone https://github.com/NithinPathikonda/build-vocab.git ~/.claude/skills/build-vocab
```

```bash
git clone https://github.com/NithinPathikonda/build-vocab.git ~/.gemini/config/skills/build-vocab
```

Start a new chat afterwards. To check that it works, ask: "Use build-vocab. What is it called when a payment is taken twice, and how do I stop it?" The answer should mention **idempotency**.

To update later, use the folder of your tool:

```bash
git -C ~/.claude/skills/build-vocab pull
```

### ChatGPT, Gemini and other chat apps

Nothing to install. Copy a prompt from [finding words](finding-words.md#copy-paste-version-for-chat-apps) into the chat. Use an app that can search the web, or it can't check its sources.

### The pages

Download the repository and double-click `index.html`, `list.html` or `quiz.html`. They work offline and don't need Python.

## What do you want to do?

You want to | Do this
---|---
Start a project | Ask for it in plain words. See [Start a project](#start-a-project)
Fix something that feels wrong | See [Fix a result](#fix-a-result)
Learn a new subject before you start | See [Research a subject](#research-a-subject)
Find one word | Ask your AI tool "what is it called when…", or search in `list.html`
See how ideas connect | Open `index.html`
Practise the words | Open `quiz.html`

The next three sections have prompts for Claude Code and Antigravity. Replace the parts in brackets.

### Start a project

Say what you want, who it's for and what counts as finished. Don't ask for something "small" or "simple" unless you mean it, because the AI will take you at your word.

```text
Make [what you want] for [who it's for]. It's finished when [what must work].
```

If the subject is new to you, or a mistake would be costly, [research it](#research-a-subject) first.

### Fix a result

Use what was made, and try to cheat it. Then list the two or three problems that bother you most.

```text
Use build-vocab and follow "Fix it with exact words" in its docs/finding-words.md.

What I made: [folder or description]
What feels wrong:
1. [in your own words]
2. [in your own words]

Find the cause and the exact word for each problem. Show me the words and the proof list. Then fix only these problems and keep everything else the same. Test each fix from several positions or with several inputs, and list each test as pass or fail.
```

The proof list shows which words were really checked. Don't trust a word marked "confirmed" without a link and a sentence.

Don't stop at the report. Try it yourself, and send another round if something is still wrong.

### Research a subject

```text
Use build-vocab and follow "Research a subject" in its docs/finding-words.md, at the standard level.

I want to make: [your idea]
It's for: [who]
I'll give the request to: [tool]

Give me one finished request first, then the words, then the proof list. Don't change the build-vocab repo. Stop there and wait for me before you build anything.
```

Read the words and open a source or two. When you're happy, reply "build it".

Use the "deep" level when the subject is unfamiliar or mistakes would be costly.

### Example

A horror game caught the player right after they picked up the key.

- **In plain words:** "I get caught the moment I take the key."
- **Cause:** the monster gets no warning step and can catch you at once.
- **Words:** *telegraphing*, a sign of what an enemy will do next, and *grace period*, a short time when you can't be caught.
- **Request:** "Add telegraphing and a grace period after the key is taken. Fixed when the player always has a few seconds to react."

The [evaluation](evaluation.md#fixing-the-plain-game-with-exact-words) shows what happened next.

## Use the pages

- **`index.html`** is the 3D map. Choose **Assemble a blueprint** to see the words for a common kind of project, or open a term to see what it connects to.
- **`list.html`** is a plain list you can search. Describe the problem in your own words.
- **`quiz.html`** helps you remember the words.

The pages can also copy a brief for your AI. Tests found no proven gain from the blueprint brief over a plain request, so treat it as a checklist for yourself.

## Use the terminal

Run these from the repository folder.

Command | What it does
---|---
`python3.15 vocab.py find "it charged twice"` | Finds a word from a description
`python3.15 vocab.py connect "churn"` | Shows what a word is linked to
`python3.15 vocab.py blueprint "online store"` | Lists the words for a kind of project, by stage
`python3.15 vocab.py fields` | Lists the subjects and their file names
`python3.15 vocab.py pack gaming ai-video` | Prints whole subjects to paste into a chat app
`python3.15 vocab.py known "vision cone" "FSM"` | Checks which names are already saved

## Save new words

New words are never saved unless you ask, which keeps the vocabulary clean. When a word has helped you, tell your AI tool:

```text
Save [words] to build-vocab. Follow its AGENTS.md and docs/writing-entries.md, and run every check. Show me the entries before you commit.
```

You can also ask it to record the result in the [word log](word-log.md), including words that made no difference.

## What to expect

- **Search isn't always right.** It matches words, not meaning. Read the meaning before you use the first result.
- **Exact words aren't magic.** AI tools already know many of them. They help you explain a problem, but no test here has proven that they make better results.
- **AI tools can report success too early.** Look at the result yourself, and open a source or two.
- **Some entries cover health, law, money and property.** They explain words. They aren't advice.

## If something goes wrong

Problem | What to do
---|---
"Build Vocab needs Python 3.15 or later" | Type `python3.15`, not `python3`
"python3.15: command not found" | Install Python 3.15, then open a new terminal
"Unknown field" | Run `python3.15 vocab.py fields` and use a name from that list, such as `ai-video`
The AI tool doesn't use the skill | Start a new chat and say "use build-vocab"
The search result doesn't fit | Describe the cause, not the feeling: "running costs nothing" instead of "too easy"
"No blueprint fits that idea" | That's fine. Use [Start a project](#start-a-project)
A word has no good source | Leave it out, and describe the fix plainly with a number

## Read more

- [Finding words](finding-words.md): the full workflow
- [Mix-ups](mixups.md): pairs of words people confuse
- [Evaluation](evaluation.md): what has been tested, including what didn't work
- [All docs](README.md)
