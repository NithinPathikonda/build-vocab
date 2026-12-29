# Finding the right words for a project

Exact words help most when something is wrong and you can't name it. So the usual order is: make a first version from a plain request, look at it, then use exact words to fix what's wrong.

## Which way to start

Situation | Start with
---|---
Most projects | A plain request, then [Fix it with exact words](#fix-it-with-exact-words)
A subject the owner or the AI doesn't know well | [Research a subject](#research-a-subject) first
Mistakes would be costly, or the result can't easily be redone | [Research a subject](#research-a-subject) first
"What is this called?" | Steps 2 to 4 of [Fix it with exact words](#fix-it-with-exact-words)

Why plain first: in [one comparison](evaluation.md#plain-request-against-a-vocabulary-request), a plain request made a better game than a detailed one full of exact words. The AI already knew the words, and the extra limits held it back. In [a first try](evaluation.md#fixing-the-plain-game-with-exact-words), fixing the plain game this way worked after two rounds. That is one game, so the order is sensible but not proven.

## Fix it with exact words

### 1. Make the first version from a plain request

Say what is wanted, who it's for and what counts as finished, in the owner's own words. Don't add limits the owner didn't ask for, such as "small", "minimal" or "no detail".

### 2. Look at the result and write down what's wrong

Use the thing, don't just read the code. Try the easiest way to cheat it. Write each problem in plain words, then add its **cause**, because causes are much easier to look up than feelings:

What feels wrong | Cause in plain words | Word
---|---|---
"It's too easy" | Running costs nothing, so I can outrun it | Stamina
"I can't see anything" | Nothing lights what the flashlight misses | Ambient light, or fill light
"It doesn't look like the same person" | The face changes between shots | Character consistency

Fix the two or three problems that matter most first.

### 3. Look for the word here

Search for the cause with `python3.15 vocab.py find "<cause>"`, then read the matching file in `fields/`. A result counts only if its meaning really names the cause. Search often returns something unrelated **without** a weak match warning, so never accept a word just because it came first.

### 4. If it isn't here, fetch it

Work down this list and stop as soon as the word is confirmed:

1. Describe the cause three ways: what happens, what should happen instead, and what a professional would measure or adjust.
2. Search the web for each description with the subject added, such as `limit sprinting so the player can't outrun the enemy game design`. Collect 3 to 5 names.
3. Look the names up in a glossary, an official manual or a book chapter. See [Where to look](#where-to-look).
4. Try the neighbouring professions. A game that is too dark is a lighting problem, so film and photography have words for it.
5. Confirm the word with step 7 of [Research a subject](#research-a-subject).

If nothing fits, say so and give the fix as a plain instruction with a number in it, such as "running lasts 5 seconds, then takes 8 to recover". Don't use a doubtful word, and never invent a name.

### 5. Ask for the fix

For each problem, give the word, what should change, and how to tell it's fixed:

> Add stamina: running drains it in about 5 seconds and it refills in about 8. Fixed when sprinting straight from the key to the exit usually gets you caught.

Write one request, not several versions to choose from. Ask for only these fixes, and say that everything else should stay as it is. If something has several states, the test must name each one. "Add a status icon" passes with an icon that never changes.

End your answer with the [proof list](#proof-list).

### 6. Check it again

Repeat the exact test that showed the problem, then try it from several other positions, directions or inputs. One good result proves little: a jump scare that worked facing north showed the back of the monster's head facing east. Check too that nothing else changed.

If it isn't fixed, the word or the cause was wrong, so go back to step 2. Stop when no important problem is left.

## Research a subject

No vocabulary can cover every domain, and no one can read everything written about one. This part maps the whole subject cheaply, then reads closely only what the request needs. It ends with a short list of confirmed words and a request that uses them correctly.

### How much to do

Level | Use it when | Sources to open
---|---|---
Quick | One missing word | 1 or 2
Standard | The usual choice when you research a project | 5 to 10
Deep | An unfamiliar subject, or mistakes would be costly | 15 to 25, including book chapters or papers

Say which level you used. Move up a level if the coverage table in step 6 still has gaps.

### 1. Take the request apart

Copy the request, then list:

- **Goal:** what is being made, for whom, and which tool will receive the words.
- **Vague parts:** every phrase that leaves a decision open, such as "scary" or "something hunts you". These are what you need words for.
- **Missing parts:** what the request never says, such as the platform, the size, or what counts as finished.

Ask the owner only about a missing part that would change the whole project. Otherwise choose a sensible default and say so.

### 2. Read what we already have

Run `python3.15 vocab.py fields`, then read every matching file in `fields/` in full. Search only matches words. Reading matches meaning.

### 3. Map the whole subject

Open two or three sources that show the shape of the subject, and read only their structure:

- the contents page of a professional book
- a course outline
- an encyclopedia outline or the headings of its main article

Merge them into 4 to 7 decisions the professionals make. This shows you the parts of the subject you didn't know to ask about.

### 4. Collect candidate words (repo sources + freehand pass)

Do both before filtering:

- **Source pass:** for each decision, gather names from the sources in [Where to look](#where-to-look). Look from three sides: the stages of the work, the settings people adjust, and what goes wrong. Only note the name and where you saw it. Don't study it yet.
- **Freehand pass:** without limiting yourself to `fields/` or the repo's lists, independently write down the exact domain words, mechanics, settings, and APIs you would reach for with free hands. Treat these strictly as candidates—they must still go through step 5 (`vocab.py known`) and step 7 (confirmed on an opened authoritative page), never accepted from memory alone.

If you know the feeling but not the name, search for the description, collect 3 to 5 possible names, and check each one in step 7.

Open independent pages at the same time if your tool can, but send requests to any one site one after another. If a site refuses, use another one.

### 5. Remove what we already have

```bash
python3.15 vocab.py known "vision cone" "pathfinding" "FSM"
```

This says which names are already saved. It compares names, not meanings, so also check the files you read in step 2 for the same idea under another name.

### 6. Check coverage and decide when to stop

Fill in one row per decision:

Decision | Vague part it settles | Words found | Still missing
---|---|---|---

Stop when every decision has at least one word that settles it, and the last two sources added nothing worth keeping. Otherwise search again, only for the gaps. If a gap stays open, say so rather than filling it with a weak word.

### 7. Confirm each word

Open the page that explains the word, and copy the sentence that does it into your notes. A home page or a manual's front page doesn't count, and neither does a page that only mentions the word in passing. Keep the word only if all of these are true:

1. It settles a vague or missing part of the request.
2. Two independent sources use it in this sense, or one official manual or standard does. Two pages that copy each other count as one.
3. The source is current. A page can open normally and still describe a tool that has been shut down, so look for dates and warnings.
4. You can say what it does **and what it doesn't do**.
5. The AI probably wouldn't do it without being told. Common words such as "pathfinding" in a game request often change nothing.

Write the meaning in your own words. Never write a definition or link from memory. Mark anything you couldn't open or find explained as **unconfirmed**, but read the whole page first: the meaning you need may be further down. Wikipedia's page on "grace period" starts with law and gives the games meaning just after it. Aim for 10 to 20 words, counting the ones we already had.

### 8. Write the request

Keep the owner's ambition. Don't add limits they didn't ask for: exact words should sharpen the request, not shrink it.

Write one request, not several versions to choose from.

- **Coding agents:** one short, precise request.
- **Chat apps:** one self-contained message with the context included.
- **Video and image generators:** subject, action, shot, camera movement, light, style, then things to avoid if the tool supports that.

### 9. Test the request before handing it over

Read it back one sentence at a time:

- **Does each word do what the sentence says?** "Ambient occlusion so corners stay readable" is wrong, because ambient occlusion darkens corners.
- **Do any two sentences disagree?** For example, a two-story house and a first version with one floor.
- **Is anything from step 1 still vague or missing?** Check the platform, the size, and what counts as finished.
- **What is the easiest way to cheat this?** Imagine someone reaching the goal while skipping the point of it. If the request allows that, find the word for what prevents it. A horror game was built with every word followed, yet sprinting won it in 10 seconds because nothing limited running. The missing word was "stamina".
- **Would plain words do the same job?** If so, take the special word out.

### 10. Report, and save only if asked

Give the owner one merged request, the words grouped by decision, the coverage table, a short **Repo vs Freehand** note (which kept words came from `fields/`, which came from the freehand pass and were confirmed, and any freehand terms dropped as redundant, weak, or unconfirmed), and the [proof list](#proof-list). List new words under **"Not in the vocabulary yet"**.

Don't change `fields/`, `links.md`, `blueprints.md` or `sources.md` unless the owner asks. Earlier automatic drafts picked nonsense terms, so saving stays a deliberate step that follows [writing-entries.md](writing-entries.md). If a source was especially good, offer to add it to the starting pages below, so the next search is faster. After the project, [word-log.md](word-log.md) can record which words made a difference.

## Proof list

End every answer that gives words for a project with this list, so the owner can see what was really checked. A quick "what is this called?" doesn't need it.

Word | Status | Page opened | Sentence that explains it
---|---|---|---
Idempotency | Saved here | `fields/backend-api.md` | Not needed
Vision cone | Confirmed | Link to the exact page | Copied from the page
Suggestion chip | **Unconfirmed** | None, only seen in search results | None

- **Saved here** means you found the word and its meaning in `fields/`. Name the file.
- **Confirmed** needs a page you opened in this task, its link and the copied sentence. A search result, a site's name or your own memory isn't enough. Neither is "confirmed from the docs" without a link.
- Everything else is **Unconfirmed**. That's fine to report, but not to hide.

Above the list, say how many pages you opened and which level of research that matches. If you opened none, say so.

## Where to look

Best first. You don't need every kind, only enough to fill the coverage table.

Kind of source | Good for | How to find it
---|---|---
Encyclopedias | Breadth, and names for things | Wikipedia "Glossary of…" and "Outline of…" pages, and the main article's headings
Books | The shape of a subject, and depth | See [Using books](#using-books)
Trade bodies, standards, universities and museums | Confirmed definitions | `"field capacity" irrigation glossary site:edu OR site:gov OR site:fao.org`
Official software manuals | Working words, because they are on the menus | `focal length site:docs.blender.org`
The target AI tool's own guide | Words that tool documents | `prompt guide camera movement site:aistudio.google.com`
Research papers | New subjects without books yet | Survey papers on [arXiv](https://arxiv.org/)
Talks and articles by people who did the work | How words are used in practice | `stealth enemy AI vision site:gamedeveloper.com`
Job descriptions | What professionals are asked to do | `"lighting artist" responsibilities`
Forums | How beginners describe a problem, never definitions | `"face changes between shots" AI video site:reddit.com`

Don't use marketing blogs or AI-written pages.

### Using books

Most books can't be read free online, but their contents pages usually can, and those are enough for step 3.

- **Find books:** [Open Library](https://openlibrary.org/) lists books by subject and shows which can be read or borrowed.
- **See the chapters of a closed book:** many academic publishers list them in Crossref. Put the ISBN, without dashes, in `https://api.crossref.org/works?filter=isbn:9781003199250&rows=60&select=title,DOI`. That example lists the chapters of a book on horror game design.
- **Read free books in full:** [OpenStax](https://openstax.org/subjects) for textbooks, [OAPEN](https://library.oapen.org/) and [DOAB](https://doabooks.org/) for academic books, and [Wikibooks](https://en.wikibooks.org/wiki/Main_Page).

A chapter title shows that a topic exists. It doesn't confirm a definition. Never say you read a book when you saw only its contents page, and never use pirated copies.

## Worked example: "a scary game where something hunts you in a dark house"

- **Vague parts:** "something hunts you" doesn't say how it finds you. "Scary" doesn't say what creates the tension.
- **Already here:** `fields/gaming.md` has *Core loop*, *Greybox*, *Pathfinding*, *Finite state machine* and *Raycast*.
- **Map:** the chapter list of a book on horror game design, found through Crossref, and the free contents page of [Game AI Pro](https://www.gameaipro.com/), which has a chapter on how enemies notice the player in a stealth game.
- **Gaps:** how the hunter sees, and what controls the pacing. Two words settled them, each confirmed in two sources:
  - **Vision cone** (*not in the vocabulary yet*): the area in front of an enemy where it can notice you. It doesn't check for walls, so it needs a line-of-sight test too. Sources: the Game AI Pro chapter and [an article on Splinter Cell: Blacklist](https://www.gamedeveloper.com/design/bringing-balance-to-stealth-ai-in-splinter-cell-blacklist).
  - **AI director** (*not in the vocabulary yet*): a system that watches the player and adjusts the pressure. It doesn't control the enemy's moves directly. Sources: [an article on Alien: Isolation](https://www.gamedeveloper.com/design/the-perfect-organism-the-ai-of-alien-isolation) and [Wikipedia on difficulty balancing](https://en.wikipedia.org/wiki/Dynamic_game_difficulty_balancing).
- **Part of the request:**
  > The hunter notices the player through a vision cone, confirmed by a raycast so it can't see through walls. A simple AI director sends it toward the player's area when things are quiet, and pulls it back after a long chase.

## Starting pages for four areas

These save time in steps 3 and 4. Each page was opened and read before it was added.

Area | Starting page | What it is good for
---|---|---
AI video and film | [Glossary of motion picture terms (Wikipedia)](https://en.wikipedia.org/wiki/Glossary_of_motion_picture_terms) | Broad list of camera, lighting, editing and production terms
AI video and film | [Film Analysis (Yale Film Studies)](https://filmanalysis.yale.edu/) | University guide to mise-en-scène, cinematography, editing and sound
AI video and film | [Gemini Omni Flash guide (Google AI Studio)](https://aistudio.google.com/docs/omni) | Official video prompt guide, including shots, camera movement and lighting
Games | [Glossary of video game terms (Wikipedia)](https://en.wikipedia.org/wiki/Glossary_of_video_game_terms) | Broad map of game mechanics, genres and player-facing concepts
Games | [Key concepts overview (Godot Engine Docs)](https://docs.godotengine.org/en/stable/getting_started/introduction/key_concepts_overview.html) | Official manual explaining scenes, nodes, signals and game structure
Games | [Unity User Manual (Unity Docs)](https://docs.unity.com/en-us/engine/6000.7/manual) | Official engine manual for physics, rendering, animation, UI and audio
Games | [Game AI Pro](https://www.gameaipro.com/) | Free book chapters by game programmers on how enemies see, move and decide
Games | [Game development (MDN)](https://developer.mozilla.org/en-US/docs/Games) | Official browser game guides covering loops, input and rendering
Trading and finance | [Futures Glossary (CFTC)](https://www.cftc.gov/LearnAndProtect/AdvisoriesAndArticles/CFTCGlossary/index.htm) | U.S. regulator definitions for orders, margin, derivatives and market structure
Trading and finance | [Outline of finance (Wikipedia)](https://en.wikipedia.org/wiki/Outline_of_finance) | Top-down map of markets, instruments, risk and corporate finance
Trading and finance | [Glossary of economics (Wikipedia)](https://en.wikipedia.org/wiki/Glossary_of_economics) | Concise definitions of macro, micro and market terms
Image, animation and art | [About the Getty Vocabularies (Getty)](https://www.getty.edu/research-conservation/tools-databases/vocabularies/about/) | Explains the Art & Architecture Thesaurus, a standard vocabulary for art, styles and materials
Image, animation and art | [Blender Manual (Blender)](https://docs.blender.org/manual/en/latest/) | Official 3D manual for cameras, lighting, shaders, rigging and animation
Image, animation and art | [Glossary of computer graphics (Wikipedia)](https://en.wikipedia.org/wiki/Glossary_of_computer_graphics) | Broad reference for rendering, shading and image-synthesis terms
Image, animation and art | [Image generation guide (Google AI Studio)](https://aistudio.google.com/docs/image-generation) | Official image prompt advice on composition, camera and lighting

## Copy-paste version for chat apps

If your project fits fields already in this repository, print a compact word list to paste directly into any chat app:

```bash
python3.15 vocab.py pack video-audio-photo 3d-motion-graphics
```

To fix something that already exists, use this prompt in ChatGPT, Gemini or Claude:

```text
Here is what I made: [describe it, or attach it]
What feels wrong: [your own words]

1. For each problem, work out the cause in plain words.
2. Find the professional word for that cause. Look it up in glossaries, official manuals or books, open the page that explains it, read all of it, then link it and quote the sentence. A home page doesn't count. If nothing fits, say so and describe the fix plainly with a number. Never invent a word or a link.
3. Write one request I can paste into [tool]. For each problem, give the word, what should change, and how I can tell it's fixed, tested from several positions or inputs. Ask for only these fixes and keep everything else the same.

Give me the request first, just one version. Then list every word with a short meaning, the link you opened and the sentence that explains it. Mark a word UNCONFIRMED if you only saw it in search results or know it from memory.
```

When a subject is new to you or needs words outside this repository, use this prompt in ChatGPT, Gemini or Claude. Replace the bracketed lines at the top before sending.

```text
I am starting a project:
- What I am making: [project]
- Who it is for: [audience or user]
- Tool that will receive the final request: [coding agent / chat app / video or image generator]

Find the 10 to 20 professional words that would make this request exact, then rewrite it:
1. List the vague phrases in my request and anything important it leaves out.
2. Map the whole subject first. Use the contents pages of professional books, course outlines and encyclopedia outlines. Split the work into 4 to 7 decisions.
3. For each decision, collect words from encyclopedias, books, universities, trade bodies, official manuals and the target tool's own guide. Cover the stages of the work, the settings people adjust and what goes wrong. Don't use marketing blogs or social media for definitions.
4. Make a table: decision, vague part it settles, words found, still missing. Search again only for the gaps. Stop when two sources in a row add nothing useful.
5. Keep a word only if it settles something in my request and you opened the page that explains it, not a home page. Read the whole page before giving up on a word. Use two independent sources, or one official manual. Mark anything else UNCONFIRMED. Never invent links, never say you read a book when you saw only its contents, and skip guides for tools that have been shut down.
6. Write one ready-to-paste request for my target tool. Don't add limits I didn't ask for:
   - Coding agent: one short, precise request.
   - Chat app: one self-contained message.
   - Video or image generator: subject, action, shot, camera movement, light, style, then things to avoid.
7. Check it sentence by sentence before showing me. Does each word really do what the sentence says? Do any sentences disagree? Is the platform, size or finish line missing? What is the easiest way to cheat it, and does the request prevent that? Fix what you find.

Give me the final request first, just one version. Then list the words grouped by decision, each with a meaning under 12 words, the link you opened and the sentence that explains it. Mark a word UNCONFIRMED if you only saw it in search results or know it from memory. Say how many pages you opened.
```
