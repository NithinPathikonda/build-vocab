# Build Vocab

**Know the feeling, not the word?** Describe it badly, get the exact term, and see how it connects to everything else you're building.

![The hologram assembling the terms for a multiplayer game, stage by stage](docs/hologram.gif)

You think | The term | You tell your AI
---|---|---
"hits feel weak" | **Hit pause** | Add 60ms of hit pause on heavy attacks.
"it charged twice" | **Idempotency** | Make the payment endpoint idempotent with an idempotency key.
"remind me before I forget" | **Spaced repetition** | Build flashcards with spaced repetition.

1,414 terms, 37 fields, 1,223 explained connections, 26 blueprints and 66 live demos. 1,182 terms link to a source. No account, no dependencies.

**© 2026 Nithin Pathikonda. All rights reserved.** You're welcome to look around and star it. Using, copying or changing it needs written permission: see [LICENSE](LICENSE).

**New here?** The [user guide](docs/user-guide.md) covers setup, everyday use and prompts to copy.

**AI assistants:** read [AGENTS.md](AGENTS.md) before you do anything here, and follow its steps.

## The hologram

Open `index.html`. It works offline.

- **Assemble a blueprint.** Pick a SaaS app, a game, a store, a blog or 22 others. The terms you need fly into stages, and one click copies a brief for your AI.
- **Open a term.** See what it touches and why, in sentences like "Churn lowers LTV".
- **Trace two terms.** Find the chain between any two ideas, such as Churn and Hashing.

Prefer a plain searchable page? Open `list.html`. Want to learn the words? Open `quiz.html`, which keeps your streak and brings back the ones you miss. Not sure which of two words you mean? See [mix-ups](docs/mixups.md).

Terms you can see, such as Modal, Easing and Contrast ratio, come with a small live demo.

## Made while testing it

[Dark House](https://nithinpathikonda.github.io/dark-house/) is a horror game you can play in your browser on a computer. It began as a plain request, and exact words were then used to describe what to fix. The [evaluation](docs/evaluation.md#fixing-the-plain-game-with-exact-words) shows what worked and what didn't. Be warned: it has a loud jump scare and flashing light.

## Use it from your AI tool

This folder is a skill, so an assistant can look up terms while it works. These steps are for the owner and people with permission.

Claude Code:

```bash
git clone https://github.com/NithinPathikonda/build-vocab.git ~/.claude/skills/build-vocab
```

Google Antigravity:

```bash
git clone https://github.com/NithinPathikonda/build-vocab.git ~/.gemini/config/skills/build-vocab
```

## Use it in a terminal

Needs Python 3.15 or later, and nothing else.

```bash
python3.15 vocab.py find "box that pops up over the page"
```

```bash
python3.15 vocab.py connect "churn"
```

```bash
python3.15 vocab.py blueprint "clothing brand"
```

```bash
python3.15 vocab.py pack video-audio-photo 3d-motion-graphics
```

## Fields

- [3D, animation and motion](fields/3d-motion-graphics.md)
- [AI and machine learning](fields/ai-ml.md)
- [AI video and short films](fields/ai-video.md)
- [Architecture and construction](fields/architecture-construction.md)
- [Automation and integrations](fields/automation-integration.md)
- [Backend and APIs](fields/backend-api.md)
- [Business and startups](fields/business-startup.md)
- [Crypto and web3](fields/crypto-web3.md)
- [Data and analytics](fields/data-analytics.md)
- [Databases](fields/databases.md)
- [UI, UX and visual design](fields/design-ui-ux.md)
- [Deployment, DevOps and cloud](fields/devops-cloud.md)
- [Ecommerce and payments](fields/ecommerce-payments.md)
- [Education and learning](fields/education-learning.md)
- [Events and planning](fields/events-planning.md)
- [Fashion and apparel](fields/fashion-apparel.md)
- [Finance and accounting](fields/finance-accounting.md)
- [Food, cooking and restaurants](fields/food-cooking.md)
- [Gaming and game development](fields/gaming.md)
- [Hardware, IoT and making](fields/hardware-iot-robotics.md)
- [Health and fitness](fields/health-fitness.md)
- [HR, hiring and careers](fields/hr-hiring-careers.md)
- [Law and contracts](fields/law-contracts.md)
- [Marketing, SEO and growth](fields/marketing-growth.md)
- [Mobile apps](fields/mobile.md)
- [Music production](fields/music-production.md)
- [Product and project management](fields/product-project.md)
- [Real estate and property](fields/real-estate.md)
- [Science and research](fields/science-research.md)
- [Security, privacy and legal](fields/security-privacy.md)
- [Stocks, trading and investing](fields/stocks-investing.md)
- [Testing and debugging](fields/testing-debugging.md)
- [Travel and hospitality](fields/travel-hospitality.md)
- [Vibecoding and working with Claude](fields/vibecoding.md)
- [Video, audio, photo and image prompts](fields/video-audio-photo.md)
- [Web and frontend](fields/web-frontend.md)
- [Writing and content](fields/writing-content.md)

## Add to it

This is for the owner and invited contributors. Have an idea for a term? Open an issue.

- **A term:** add a row to a file in `fields/`. The third column matters most: write what someone would really say when they don't know the word.
- **A connection:** add a row to `links.md`. It has to read as a true sentence, left to right.
- **A blueprint:** add a section to `blueprints.md`.

Setup, checks and commit rules are in the [docs](docs/README.md). Starting a project in a domain not covered here? Follow [finding words](docs/finding-words.md). AI agents should read [AGENTS.md](AGENTS.md) first.

The health, property, stocks, finance, crypto and legal entries explain vocabulary. They are not advice.
