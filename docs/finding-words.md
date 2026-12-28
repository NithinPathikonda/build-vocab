# Finding the right words for a project

No fixed vocabulary can cover every domain. When you start a project in a field this repository covers thinly — or does not cover yet — follow this workflow to find the exact working words professionals use and hand them to the tool doing the work.

## The 10-step workflow

### 1. Frame the job

Write down three things before searching:

- **What is being made** (for example, a 30-second animated short or a farm irrigation planner).
- **For whom** (the audience or user).
- **Which tool will receive the words** (a coding agent, a chat app, or an image or video generator).

### 2. Check this repository first

Run `python3.15 vocab.py fields` to see which fields exist, then read the whole matching files in `fields/`.

Do not rely on a single `vocab.py find` query. Search only matches words, so it misses ideas described differently; reading the full file lets you spot every relevant term by meaning. Also run `python3.15 vocab.py blueprint "<idea>"` — if a blueprint fits, use it as a private decision checklist, not a list of features to show users.

### 3. Map the domain

Name the professionals who do this job, then split the work into 4 to 7 decisions they make.

Example for a short film (director, cinematographer, gaffer, sound designer, editor):

1. Story
2. Shot
3. Light
4. Movement
5. Sound
6. Edit
7. Consistency

### 4. Search where professionals name things (best first)

Work down this list in order until your 4 to 7 decisions are covered:

1. **Wikipedia "Glossary of…" and "Outline of…" pages**, for breadth.
   - Example: `"Glossary of motion picture terms" site:en.wikipedia.org`
   - Example: `"Outline of finance" site:en.wikipedia.org`
2. **Trade body, standards, university and museum glossaries**, for verified definitions.
   - Example: `"evapotranspiration" "field capacity" irrigation glossary site:edu OR site:gov OR site:fao.org`
   - Example: `"silhouette" "drape" fashion glossary site:edu OR site:vam.ac.uk`
3. **Official manuals of the main software** (menu labels are working words).
   - Example: `"piano roll" site:image-line.com OR site:ableton.com`
   - Example: `camera focal length site:docs.blender.org`
4. **The target AI tool's own prompt guide**, for tool-specific controls and terms.
   - Example: `Gemini Omni Flash prompt guide camera movement site:aistudio.google.com`
   - Example: `image generation prompt guide lighting style site:aistudio.google.com`
5. **Course outlines, textbook tables of contents and survey papers**, for structure.
   - Example: `"irrigation scheduling" syllabus OR "table of contents" site:edu`
6. **Job descriptions**, for what professionals are actually asked to do.
   - Example: `"cinematographer" OR "director of photography" job description responsibilities`
7. **Forums**, only for how beginners describe problems — never for definitions.
   - Example: `"face changes between shots" AI video site:reddit.com`

### 5. Make three passes

Search each decision from three angles:

- **Stages of the work**: what happens in order from start to finish.
- **Settings you can change**: the knobs, units and options professionals tune.
- **What goes wrong**: failure modes in plain words (such as *"the face changes between shots"* or *"water runs off the field before soaking in"*).

### 6. When the name is unknown, search from the feeling

1. Describe the symptom or visual effect in plain words.
2. Collect 3 to 5 candidate professional names from the results.
3. Look up each candidate in a glossary, standard or official manual.
4. Confirm it means the exact thing you want, not a cousin with a similar name.

### 7. Filter hard

Keep a word only if it passes all three tests:

1. **It changes the result**: using the term instead of plain words makes the instruction more specific.
2. **It is verified**: two independent sources, or one official manual or standard, use it in this sense.
3. **It is not a duplicate**: it is not already in `fields/` under another name (check with `python3.15 vocab.py find`).

Aim for **10 to 20 words**. A short, sharp list beats a long glossary dump.

### 8. Confirm every definition and link

Open and read every source page yourself before keeping a word. Never write a definition or URL from memory. Write the meaning in your own words, and mark anything you could not open and confirm as **unconfirmed**.

Check that the page is current too. A page can open normally and still describe a tool that has been shut down, so look for warnings and dates, especially in guides for AI tools.

### 9. Hand over in the right shape

Format the final output for the tool that will use it:

- **Coding agents (Claude Code, Antigravity)**: one short, precise request using the chosen terms.
- **Chat apps (ChatGPT, Gemini, Claude)**: one self-contained paste with context, constraints and the chosen terms.
- **Video and image generators**: write in order — **subject, action, shot, camera movement, light, style**, followed by **things to avoid** if that tool supports negative prompts.

### 10. Save only if the owner asks

Do not add new terms to `fields/`, `links.md`, `blueprints.md` or `sources.md` unless the owner asks you to. Instead, list any terms that are not in the repository under **"Not in the vocabulary yet"**.

Earlier automatic drafts picked up weak or nonsense terms, so saving stays a deliberate step that follows [writing-entries.md](writing-entries.md). After a project, you can record which words actually made a difference in [word-log.md](word-log.md).

## Worked example: one moody rain scene for an AI video generator

- **Frame**: a 6-second noir alley clip for a short film teaser, sent to a video generator.
- **Repo check**: read `fields/video-audio-photo.md` — already has *Wide / medium / close-up shot*, *Low angle*, *Tracking shot*, *Dolly*, *Depth of field*, *Rim light*, *Chiaroscuro*, *Color grading*, *Foley*.
- **Research gap**: checked [Yale Film Analysis](https://filmanalysis.yale.edu/) and [Wikipedia's Glossary of motion picture terms](https://en.wikipedia.org/wiki/Glossary_of_motion_picture_terms) for two missing words:
  - **Rack focus** (*not in the vocabulary yet*): shifting focus during a shot from one subject to another.
  - **Establishing shot** (*not in the vocabulary yet*): opening wide shot that shows where the scene takes place.
- **Handover (video generator shape)**:
  > Subject: a tired detective in a wet trench coat. Action: pauses under a streetlamp and looks down a narrow alley. Shot: establishing wide shot, then a rack focus from rain on the foreground railing to his face, shallow depth of field. Camera movement: slow dolly in from a low angle. Light: chiaroscuro streetlamp with a cool rim light on wet shoulders. Style: 35mm noir color grading with deep shadows, realistic rain foley. Avoid: sudden cuts, drifting facial features, extra limbs.

## Starting pages for four areas

Every page below was opened, read and checked with `curl` (HTTP 200). No vendor marketing blogs or AI-written pages.

Area | Starting page | What it is good for
---|---|---
AI video and film | [Glossary of motion picture terms (Wikipedia)](https://en.wikipedia.org/wiki/Glossary_of_motion_picture_terms) | Broad list of camera, lighting, editing and production terms
AI video and film | [Film Analysis (Yale Film Studies)](https://filmanalysis.yale.edu/) | University guide to mise-en-scène, cinematography, editing and sound
AI video and film | [Gemini Omni Flash guide (Google AI Studio)](https://aistudio.google.com/docs/omni) | Official video prompt guide, including shots, camera movement and lighting
Games | [Glossary of video game terms (Wikipedia)](https://en.wikipedia.org/wiki/Glossary_of_video_game_terms) | Broad map of game mechanics, genres and player-facing concepts
Games | [Key concepts overview (Godot Engine Docs)](https://docs.godotengine.org/en/stable/getting_started/introduction/key_concepts_overview.html) | Official manual explaining scenes, nodes, signals and game structure
Games | [Unity User Manual (Unity Docs)](https://docs.unity.com/en-us/engine/6000.7/manual) | Official engine manual for physics, rendering, animation, UI and audio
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

When a project needs words outside this repository, use this prompt in ChatGPT, Gemini or Claude. Replace the bracketed lines at the top before sending.

```text
I am starting a project:
- What I am making: [project]
- Who it is for: [audience or user]
- Tool that will receive the final request: [coding agent / chat app / video or image generator]

Find 10 to 20 exact professional terms for this work by following these steps:
1. Name the professionals who do this job and split the work into 4 to 7 key decisions.
2. Search authoritative sources first: Wikipedia glossaries/outlines, trade bodies, standards, university or museum glossaries, official software manuals, and the target tool's prompt guide. Do not use marketing blogs or social media for definitions.
3. Cover three angles: the stages of the work, the settings or units you can tune, and what usually goes wrong.
4. Keep a term only if using it instead of plain words would change the result, and only if you opened and verified a source page (mark anything you could not open as UNCONFIRMED; never invent URLs; skip guides for tools that have been shut down).
5. Return:
   - The 10 to 20 terms grouped by decision, each with a plain meaning under 12 words and its verified source link.
   - One ready-to-paste request formatted for my target tool:
     * Coding agent: one short, precise request.
     * Chat app: one self-contained paste.
     * Video/image generator: subject, action, shot, camera movement, light, style, then things to avoid.
```
