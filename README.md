# Build Vocab

The exact words for what you want to build with Claude. Look something up by describing it badly; get the real term and a sentence you can paste.

You think | The term | You tell Claude
---|---|---
"dropdown I can type in" | **Combobox** | Replace the country select with a combobox.
"hits feel weak" | **Hit pause** | Add 60ms of hit pause on heavy attacks.
"it charged twice" | **Idempotency** | Make the payment endpoint idempotent with an idempotency key.

## Use it

**In a browser:** open `index.html`. It works offline.

**In a terminal** (Python 3, nothing to install):

```bash
python3 vocab.py find "box that pops up over the page"
```

**Inside Claude Code, in every project:** put this folder at `~/.claude/skills/build-vocab`. Claude then looks up terms when your request is vague, or when you type `/build-vocab`.

## Fields

- [3D, animation and motion](fields/3d-motion-graphics.md)
- [AI and machine learning](fields/ai-ml.md)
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
- [Finance and accounting](fields/finance-accounting.md)
- [Food, cooking and restaurants](fields/food-cooking.md)
- [Gaming and game development](fields/gaming.md)
- [Hardware, IoT and making](fields/hardware-iot-robotics.md)
- [Health and fitness](fields/health-fitness.md)
- [HR, hiring and careers](fields/hr-hiring-careers.md)
- [Law and contracts](fields/law-contracts.md)
- [Marketing, SEO and growth](fields/marketing-growth.md)
- [Mobile apps](fields/mobile.md)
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

## Add a term

Add a row to a file in `fields/`, or create a new file with the same table layout:

```
Term | What it means | What you might say without it | Say this to Claude
```

Then check it and refresh the page:

```bash
python3 vocab.py build
```

The third column matters most, because it is how people find a word they don't know yet. Write what someone would really say.

The health, property, stocks, finance, crypto and legal entries explain vocabulary. They are not advice.
