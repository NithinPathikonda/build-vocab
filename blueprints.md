# Blueprints

Each blueprint is a thing people build, with the terms to use at each stage. Terms are separated by semicolons and must match an entry in `fields/`.

## SaaS web app
Also: subscription software, dashboard, startup tool, website with login
- Decide: Problem statement; ICP; MVP; Non-goals
- Design: User flow; Wireframe; Design system; Empty state
- Build: Schema; Multi-tenancy; Authentication; Background job
- Charge: Tiered pricing; Recurring billing; Webhook; Dunning
- Launch: CI/CD; Monitoring; Landing page; Activation
- Grow: Churn; LTV; CAC; Cohort analysis

## AI assistant for your documents
Also: chatbot, chat with pdf, support bot, rag, knowledge base
- Decide: Audience; Acceptance criteria; Human in the loop
- Prepare: Data cleaning; Chunking; Embedding; Vector database
- Answer: RAG; Reranking; Grounding; System prompt
- Feel: Streaming; Structured output; Fallback; Microcopy
- Protect: Prompt injection; Guardrails; Least privilege; PII
- Improve: Evals; LLM as judge; Hallucination; Prompt caching

## Multiplayer game
Also: online game, io game, browser game, shooter, unity, godot
- Decide: Core loop; Game mechanic; GDD; Vertical slice
- Play: Game loop; Collision detection; Finite state machine; Game feel
- World: Greybox; Level design; Tilemap; Low-poly
- Connect: Netcode; Client-side prediction; Tick rate; Matchmaking
- Tune: Balancing; Difficulty curve; Frame rate (FPS); Object pooling
- Earn: Free-to-play; Battle pass; LiveOps

## Online store
Also: ecommerce, shop, sell products, clothing brand, shopify
- Decide: Target market; USP; Unit economics
- Catalog: PLP; PDP; Product variant; Faceted search
- Buy: Guest checkout; Payment gateway; Hosted checkout; 3-D Secure
- Deliver: SKU; Fulfillment; Backorder; RMA
- Sell more: Upsell; AOV; Cart abandonment; Retargeting
- Get found: SEO; Schema markup; Core Web Vitals; Social proof

## Mobile habit app
Also: fitness app, tracker, iphone app, android app, health app
- Decide: Jobs to be done; MVP; Core loop
- Design: Tab bar; Bottom sheet; Haptic feedback; Empty state
- Build: Cross-platform; Offline-first; Local notification; Background sync
- Motivate: Habit streak; Gamification; Microinteraction; Home screen widget
- Release: TestFlight; App review; ASO; Crash reporting
- Learn: Activation; Retention; Event tracking

## Trading research tool
Also: stock app, trading bot, backtesting, portfolio tracker, investing
- Decide: Hypothesis; Benchmark; Non-goals
- Data: Ticker symbol; Time series; Data cleaning; Survivorship bias
- Test: Backtest; Look-ahead bias; Slippage; Overfitting
- Risk: Position sizing; Stop-loss; Drawdown; Sharpe ratio
- Show: Candlestick chart; Moving average; Dashboard; Drill-down
- Practice: Paper trading; Limit order; Alerting; Audit log

## Launch page that converts
Also: landing page, portfolio site, marketing website, waitlist
- Decide: Audience; Value proposition; Positioning
- Write: Headline; Features vs benefits; Objection handling; Microcopy
- Design: Hero section; Visual hierarchy; Typography; White space
- Trust: Social proof; Accessibility; Privacy policy
- Ship: Responsive design; Core Web Vitals; CDN; Meta description
- Improve: Conversion rate; A/B test; UTM parameters; Funnel analysis

## Video channel
Also: youtube, tiktok, reels, short film, content creator, podcast
- Decide: Audience; Content pillar; Angle
- Write: marketing-growth/Hook; Outline; Voiceover; Pacing
- Shoot: Storyboard; Shot list; Three-point lighting; Rule of thirds
- Edit: Jump cut; B-roll; Color grading; Captions
- Sound: EQ; Compression; Foley
- Grow: CTR; Engagement rate; Content calendar; UGC

## Smart home device
Also: iot, arduino, raspberry pi, robot, sensor, hardware, gadget
- Decide: vibecoding/Constraint; BOM; Tolerance
- Wire: Microcontroller; Sensor; Schematic; Pull-up resistor
- Code: Firmware; Finite state machine; Deep sleep; PWM
- Connect: MQTT; BLE; Telemetry; Encryption in transit
- Enclose: CAD; Parametric design; STL / STEP; Infill
- Run: Firmware OTA; Alerting; Dashboard

## Booking system
Also: appointment, hotel, reservation, airbnb, clinic, salon, restaurant booking
- Decide: User story; Edge case; Cancellation policy
- Model: Schema; Foreign key; Availability calendar; Transaction
- Protect: Race condition; Overbooking; Idempotency; Authorization
- Pay: Payment gateway; Dynamic pricing; Refund; Payout
- Remind: No-show; Cron job; Push notification
- Measure: Occupancy rate; RevPAR; Conversion rate

## Online course
Also: teaching, learning app, education, tutor, training, school
- Decide: Learning objective; Prerequisite; Audience
- Plan: Backward design; Curriculum; Learning path; Microlearning
- Teach: Worked example; Scaffolding; Misconception; Active recall
- Check: Formative assessment; Question bank; Rubric; Mastery learning
- Keep: Spaced repetition; Gamification; Completion rate
- Sell: Cohort-based course; Landing page; Drip campaign; Affiliate marketing

## Workflow automation
Also: bot, automate, script, zapier, n8n, email automation, agent
- Decide: SOP; Trigger; Action; ROI
- Connect: API; OAuth; Webhook; Data mapping
- Think: LLM; Structured output; Conditional logic; Tool use
- Guard: Dry run; Approval step; Idempotency; Rate limiting
- Recover: Exponential backoff; Error notification; Fallback; Log
