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
Also: landing page, marketing website, waitlist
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

## Portfolio site
Also: personal website, show my work, designer portfolio, photographer, resume site, cv
- Decide: Audience; Portfolio of work; Positioning
- Write: Tagline; Quantified achievement; Voice
- Design: Moodboard; Typography; Grid system; White space
- Build: SSG; Responsive design; Lazy loading; Dark mode
- Publish: Domain and DNS; SSL/TLS certificate; Meta description; Accessibility

## Blog or newsletter
Also: blogging, writer, articles, magazine, substack, email list, weekly email
- Decide: Audience; Content pillar; Brand voice
- Write: Outline; Headline; Lede; Copyediting
- Build: Markdown; SSG; Editorial layout; Line height
- Get found: Keyword research; Search intent; Topic cluster; Internal linking
- Subscribe: Lead magnet; Consent; Segmentation; Drip campaign
- Measure: Open rate; CTR; Churn; Content calendar

## Online marketplace
Also: buyers and sellers, two sided, etsy, ebay, second hand, freelancers, gig platform
- Decide: Business model; Customer discovery; Unit economics; Go-to-market
- List: PLP; Faceted search; Geolocation search; Edge case
- Pay: Escrow; Payout; Authorization and capture; Chargeback
- Trust: KYC; Social proof; Terms of service; Mediation
- Launch: Seed data; Referral program; Monitoring
- Grow: Retention; CAC; LTV; AOV

## Internal dashboard
Also: admin panel, back office, company tool, team reports, kpi, metrics, analytics
- Decide: Stakeholder; KPI; User story
- Data: ETL; Data dictionary; Data warehouse; Aggregation
- Show: Data visualization; Drill-down; Pivot table; Pagination
- Protect: RBAC; Row-level security; Audit log; MFA
- Speed up: Index; Query plan; Caching
- Run: Import / export; Alerting; Backup and restore

## Browser extension
Also: chrome extension, firefox addon, plugin, plug in, toolbar button, change web pages
- Decide: Pain point; Scope; Non-goals
- Design: Popover; Badge; Microcopy; Dark mode
- Build: automation-integration/Browser extension; Parsing; State; Debounce
- Protect: Least privilege; XSS; Data minimization; Privacy policy
- Test: End-to-end test; Regression test; Edge case
- Release: Semantic versioning; App review; Changelog; Error notification

## Community forum
Also: discussion board, social network, reddit, discord, members, group, comments
- Decide: Audience; Core loop; North star metric
- Model: Schema; One-to-many; Many-to-many; Soft delete
- Talk: UGC; Markdown; Full-text search; Infinite scroll
- Moderate: RBAC; Rate limiting; Terms of service; Audit log
- Return: Push notification; Gamification; Onboarding
- Protect: Input sanitization; XSS; PII; Data retention

## Local business website
Also: restaurant website, cafe, bakery, barber, plumber, menu, opening hours, small business
- Decide: Target market; USP; Buyer persona
- Write: CTA; Features vs benefits; Objection handling; Social proof
- Build: No-code / low-code; Responsive design; Form validation; Touch target
- Get found: Search intent; Schema markup; Meta description; Domain and DNS
- Trust: SSL/TLS certificate; Privacy policy; Accessibility
- Measure: Conversion rate; Attribution; UTM parameters

## Job board
Also: hiring site, recruitment, vacancies, careers page, find work, employers, candidates
- Decide: Target market; Business model; Competitive advantage
- List: Job description; Salary band; Contractor vs employee; Schema markup
- Search: Full-text search; Faceted search; Geolocation search; Deduplication
- Apply: Form validation; Object storage; Applicant tracking system; Push notification
- Protect: PII; Data retention; GDPR; Unconscious bias
- Earn: Tiered pricing; Payment gateway; Time to hire; Retention

## Fitness coaching app
Also: personal trainer, workout plan, gym, exercise program, coach clients, strength
- Decide: Persona; Jobs to be done; MVP
- Plan: Training split; Sets and reps; Progressive overload; Periodization
- Adjust: RPE; Deload; Macros; Contraindication
- Build: Cross-platform; Offline-first; Schema; Push notification
- Protect: Informed consent; PII; Limitation of liability; Encryption at rest
- Keep: Adherence; Habit streak; Recurring billing; Churn

## Personal finance tracker
Also: budget app, budget planner, budgeting, expenses, spending, money, savings, bills, net worth
- Decide: Pain point; User story; Data minimization
- Model: Double-entry; Assets / liabilities; Budget; Enum
- Import: CSV; Integration; Deduplication; Reconciliation
- Show: Time series; Sankey diagram; Forecast; Drill-down
- Protect: Encryption at rest; Biometric authentication; MFA; Privacy policy
- Guide: Emergency fund; Compound interest; Push notification

## Novel or short story
Also: write a book, fiction, ebook, author, screenplay, fantasy, characters, plot
- Decide: Premise; Audience; Point of view; Trope
- Plan: Three-act structure; Character arc; Worldbuilding; Stakes
- Draft: Inciting incident; Conflict; Show, don't tell; Foreshadowing
- Edit: Developmental edit; Pacing; Subtext; Copyediting
- Publish: Copyright; Tagline; Buyer persona

## Public API
Also: developer platform, backend service, rest endpoint, let other apps connect, sdk
- Decide: Spec; User story; Non-goals
- Design: REST; Payload; Status code; API versioning
- Protect: API key; Authorization; Rate limiting; Input sanitization
- Build: Pagination; Idempotency; Error handling; Caching
- Test: Integration test; Load test; Mock
- Run: Observability; SLA; Changelog; Usage-based pricing

## AI short film
Also: short movie, ai movie, ai video, generated video, generative film
- Story: Storyboard; Shot list; Blocking; Pacing
- Look: Aspect ratio; Establishing shot; Chiaroscuro; Color grading
- Consistency: Reference image; Character consistency; Random seed; Temporal consistency
- Generate: Text-to-video; Image-to-video; First and last frame; Negative prompt
- Camera: Rack focus; Over-the-shoulder shot; POV shot; Dolly / pan / tilt
- Cut and sound: 180-degree rule; Match on action; Lip sync; Diegetic sound

## Something else
Also: anything, any project, any idea, not listed, general, other
- Decide: Problem statement; Audience; MVP; Non-goals
- Design: User flow; Wireframe; Microcopy; Empty state
- Build: Edge case; Error handling; Form validation
- Check: Usability testing; Smoke test; Privacy policy
- Improve: Onboarding; Feedback loop; Retention
