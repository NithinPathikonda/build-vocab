# Connections

Each row reads as a sentence, left to right. Terms must match an entry in `fields/`. If a name is used in two fields, write `field/Term`.

Term | How it connects | Term
---|---|---
MVP | is the cheapest way to get | Validation
MVP | needs a tight | Scope
Scope | is protected by | Non-goals
Scope | grows out of control through | Scope creep
Feature creep | delays the | MVP
PRD | starts from a | Problem statement
PRD | breaks down into | User story
User story | is finished when it meets its | Acceptance criteria
Acceptance criteria | turn into | End-to-end test
Acceptance criteria | feed the | Definition of done
Spec | must cover every | Edge case
Edge case | is caught early by a | Unit test
Happy path | is checked first by a | Smoke test
Context | has to fit in the | Context window
Context window | is measured in | ai-ml/Token
CLAUDE.md | gives every session the same | Context
Few-shot examples | cost extra | ai-ml/Token
Grounding | reduces | Hallucination
RAG | provides | Grounding
RAG | depends on good | Chunking
RAG | gets better with | Reranking
RAG | usually searches a | Vector database
Embedding | is stored in a | Vector database
Embedding | makes possible | Semantic search
Semantic search | complements | Full-text search
Agent | acts through | Tool use
Agent | is kept safe by | Guardrails
Agent | needs a | Human in the loop
Agent | should run with | Least privilege
MCP server | gives Claude | Tool use
Prompt injection | threatens any | Agent
Evals | catch AI | Regression
Evals | can be scored by an | LLM as judge
Prompt caching | cuts the cost of a long | System prompt
Streaming | is often sent with | Server-sent events
Structured output | is usually | JSON
Fine-tuning | needs clean | Label
Fine-tuning | should be compared with | RAG
Subagent | saves the main | Context window
Skill | packages an | SOP
Technical debt | is paid down by a | Refactor
Refactor | is made safe by | Test coverage
Root cause | is found faster with | Reproduction steps
Regression | is prevented by a | Regression test
Regression | can be tracked down with | Git bisect
Diff | is reviewed in a | Pull request
Hero section | carries the | Value proposition
Hero section | points to the | CTA
CTA | drives | Conversion rate
CTA | needs strong | Visual hierarchy
Landing page | opens with a | Hero section
Landing page | gains trust from | Social proof
Landing page | is improved with an | A/B test
Modal | must meet | Accessibility
Skeleton screen | hides | Latency
Optimistic UI | hides | Latency
Debounce | protects an API from | Rate limiting
Infinite scroll | relies on | Lazy loading
Infinite scroll | is an alternative to | Pagination
Pagination | needs a good | Index
Component | is documented in a | Design system
Design system | is built from | Design tokens
Design tokens | make possible | Dark mode
Design tokens | store the | Type scale
Dark mode | must keep a good | Contrast ratio
Contrast ratio | is part of | Accessibility
Responsive design | changes at each | web-frontend/Breakpoint
SSR | requires | Hydration
SSR | helps | SEO
Core Web Vitals | affect | SEO
Core Web Vitals | penalize | Layout shift
Bundle size | slows down | Core Web Vitals
CDN | lowers | Latency
Lazy loading | improves | Core Web Vitals
PWA | works offline like an | Offline-first
SPA | relies on | State management
Friction | causes | Cart abandonment
Friction | lowers | Conversion rate
Onboarding | leads to | Activation
Empty state | is part of | Onboarding
Activation | improves | Retention
Progressive disclosure | lowers | Cognitive load
Wireframe | becomes a | Mockup
Mockup | becomes a | Prototype
Prototype | is tried out in | Usability testing
Usability testing | reveals each | Pain point
Microinteraction | depends on good | Easing
Game feel | is the game version of | Microinteraction
Moodboard | guides the | Color palette
Endpoint | returns a | Status code
Endpoint | accepts a | Payload
REST | does | CRUD
GraphQL | can suffer from an | N+1 query
Webhook | replaces | Polling
Webhook | needs | Idempotency
Webhook | receives events from a | Payment gateway
Idempotency | makes retries safe with | Exponential backoff
Idempotency | prevents a double charge in | Recurring billing
API key | belongs in an | Environment variable
API key | is protected by | Secrets management
Authentication | comes before | Authorization
OAuth | is one way to do | Authentication
Passkey | replaces a password in | Authentication
Authorization | is often built as | RBAC
Authorization | done badly causes | IDOR
Session | is an alternative to a | JWT
Background job | waits in a | Queue
Cron job | starts a | Background job
Caching | lowers | Latency
Caching | reduces load on the | Relational database
Race condition | is prevented by a | Transaction
Race condition | can cause | Overbooking
WebSocket | powers real-time | Netcode
Multi-tenancy | is enforced by | Row-level security
Rate limiting | stops | Brute force
Horizontal scaling | needs a | Load balancer
Schema | changes through a | Migration
Schema | is made of tables with a | Primary key
Foreign key | points to a | Primary key
Normalization | reduces the need for | Deduplication
Index | speeds up a | Query
Query plan | shows a missing | Index
Transaction | gives | ACID
ACID | protects a | Double-entry
SQL injection | attacks a | Query
Soft delete | supports an | Audit log
Object storage | is served through a | CDN
CI/CD | runs every | Unit test
CI/CD | makes safe | Deploy
Deploy | goes first to | devops-cloud/Staging
Deploy | needs a | Rollback
Feature flag | makes possible a | Canary release
Feature flag | can run an | A/B test
Monitoring | triggers | Alerting
Monitoring | tracks | Uptime
SLA | promises | Uptime
Postmortem | records the | Root cause
Postmortem | is a kind of | Retrospective
Runbook | is an | SOP
Load test | reveals the | Bottleneck
Load test | measures | Throughput
Autoscaling | affects | Operating expenses
Container | is managed by | Orchestration
Threat model | covers the | OWASP Top 10
XSS | is blocked by | Input sanitization
Hashing | needs a | Salt
PII | is limited by | Data minimization
PII | is protected under | GDPR
GDPR | often requires | Consent
HIPAA | protects | EHR
KYC | collects | PII
Push notification | needs | App permissions
Push notification | improves | Retention
App review | comes before | ASO
In-app purchase | powers | Free-to-play
ASO | is the app version of | SEO
Haptic feedback | adds to | Game feel
Core loop | drives | Retention
Core loop | is made of | Game mechanic
Core loop | is proven in a | Vertical slice
Difficulty curve | depends on | Balancing
Balancing | uses a | Nerf
Player progression | uses a | Skill tree
Game economy | works like | Supply chain
Loot table | feeds the | Game economy
Battle pass | creates | MRR
LiveOps | reduces | Churn
Game loop | uses | Delta time
Game loop | sets the | Frame rate (FPS)
Object pooling | protects the | Frame rate (FPS)
Finite state machine | controls each | Sprite sheet
Pathfinding | is used by a | Behavior tree
Behavior tree | controls an | NPC
Client-side prediction | hides | Latency
Client-side prediction | is like | Optimistic UI
Netcode | runs at a | Tick rate
Matchmaking | needs low | Latency
Hitbox | is a kind of | Collision detection
Hit pause | adds | Game feel
Procedural generation | creates a | Roguelike
Particle system | adds | Game feel
Low-poly | protects the | Frame rate (FPS)
Draw call | limits the | Frame rate (FPS)
LOD | reduces | Polygon count
Rigging | makes possible | Inverse kinematics
Shader | draws a | PBR material
Easing | sets the feel of a | 3d-motion-graphics/Transition
Keyframe | is smoothed by | Easing
Gamification | borrows from | Player progression
Gamification | uses a | Habit streak
Habit streak | improves | Retention
Value proposition | answers a | Pain point
Value proposition | shapes | Positioning
ICP | narrows the | Target market
ICP | becomes a | Buyer persona
Customer discovery | finds each | Pain point
Customer discovery | leads to | Product-market fit
Product-market fit | shows up as | Retention
Unit economics | compare | CAC
Unit economics | depend on | LTV
Churn | lowers | LTV
Churn | shrinks | MRR
Retention | raises | LTV
Dunning | reduces | Churn
CAC | sets the | Payback period
CTR | affects | CAC
Conversion rate | when it rises, lowers | CAC
Burn rate | shortens | Runway
Runway | is extended by | Bootstrapping
Pitch deck | explains the | Business model
Pitch deck | includes | TAM, SAM, SOM
Valuation | sets | Dilution
Dilution | changes the | Cap table
SAFE | converts on the | Cap table
Vesting | protects | Equity
Business model | sets the | Tiered pricing
Go-to-market | targets the | ICP
SaaS | earns | MRR
SaaS | relies on | Recurring billing
SaaS | needs | Multi-tenancy
Freemium | feeds | Product-led growth
Product-led growth | depends on | Activation
Funnel | is measured with | Funnel analysis
Funnel | begins with | Impressions
Lead magnet | feeds a | Drip campaign
Drip campaign | depends on | Open rate
marketing-growth/Hook | raises | Engagement rate
marketing-growth/Hook | works like a | Lede
Keyword research | reveals | Search intent
Topic cluster | uses | Internal linking
UTM parameters | make possible | Attribution
Attribution | decides | ROAS
Retargeting | recovers | Cart abandonment
Buyer persona | sets the | Tone
Brand voice | is written down in a | Style guide
Features vs benefits | sharpens the | Value proposition
Headline | is tested with an | A/B test
A/B test | needs a large enough | Sample size
A/B test | is judged by | Statistical significance
Statistical significance | is reported with an | Effect size
Null hypothesis | is tested with a | P-value
P-hacking | creates false | Statistical significance
Control group | is the science version of an | A/B test
science-research/Replication | needs a | Reproducible analysis
Selection bias | is related to | Survivorship bias
Confounder | explains | Correlation vs causation
Data cleaning | comes before | EDA
EDA | finds each | Outlier
Data pipeline | feeds a | Dashboard
Dashboard | shows each | KPI
Dashboard | uses | Drill-down
KPI | measures an | OKR
Event tracking | feeds | Funnel analysis
Cohort analysis | measures | Retention
Overfitting | ruins a | Backtest
Data leakage | is the same mistake as | Look-ahead bias
Backtest | must include | Slippage
Backtest | comes before | Paper trading
Baseline | is the machine learning version of a | Benchmark
Precision | trades off against | Recall
Classification | is checked with a | Confusion matrix
Computer vision | makes possible | OCR
Time series | describes a | Candlestick chart
Candlestick chart | is overlaid with a | Moving average
Volatility | affects | Position sizing
Position sizing | limits | Drawdown
Stop-loss | limits | Drawdown
Leverage | magnifies | Drawdown
Diversification | depends on low | Correlation
Asset allocation | is restored by | Rebalancing
Index fund | gives cheap | Diversification
Expense ratio | eats into | Compound interest
Option | can be used as a | Hedge
Sharpe ratio | divides return by | Volatility
DCF | estimates | Intrinsic value
DCF | discounts | Free cash flow
DCF | is built on | NPV
P/E ratio | uses | EPS
Fundamental analysis | reads the | 10-K
10-K | contains the | Income statement
Income statement | shows | Net profit
COGS | determines | Gross margin
Gross margin | limits | CAC
Food cost percentage | is the restaurant version of | COGS
Recipe costing | works like a | BOM
Break-even point | depends on | Fixed / variable costs
Accounts receivable | affects | Working capital
Financial model | projects | Runway
Financial model | needs a | Sensitivity analysis
Reconciliation | checks the | General ledger
Payout | is checked by | Reconciliation
Depreciation | lowers | Net profit
Smart contract | must pass an | Audit
Reentrancy | drains a | Smart contract
Private key | is backed up by a | Seed phrase
DEX | relies on a | Liquidity pool
Liquidity pool | exposes you to | Impermanent loss
Oracle | feeds a | Smart contract
PDP | uses an | Upsell
PLP | uses | Faceted search
Cart abandonment | is reduced by | Guest checkout
Upsell | raises | AOV
Bundle | raises | AOV
AOV | raises | LTV
Product variant | gets its own | SKU
Fulfillment | can be handed to a | 3PL
Lead time | affects | Backorder
Hosted checkout | reduces | PCI DSS
Payment gateway | handles a | Refund
Chargeback | lowers | Net profit
Marketplace | needs a | Payout
Marketplace | can hold money in | Escrow
Problem statement | leads to | Jobs to be done
Roadmap | orders the | Backlog
Backlog | is ranked by | Prioritization
Prioritization | can use | RICE
Epic | breaks into a | User story
Sprint | pulls work from the | Backlog
Velocity | predicts a | Milestone
Dependency | creates the | Critical path
Critical path | is drawn on a | Gantt chart
Scope creep | is controlled by a | Statement of work
Statement of work | is part of a | Contract
Outline | comes before the | Storyboard
Three-act structure | begins with the | Inciting incident
Character arc | raises the | Stakes
Worldbuilding | supports | Level design
Storyboard | becomes a | Shot list
Shot list | includes | B-roll
Shot list | mixes | Wide / medium / close-up shot
Color grading | works with | Golden hour
Depth of field | creates | Bokeh
Three-point lighting | includes a | Rim light
Rule of thirds | creates | Visual hierarchy
Voiceover | can come from | Text-to-speech
Bitrate | depends on the | Codec
Captions | improve | Accessibility
Microcontroller | runs | Firmware
Microcontroller | reads a | Sensor
Sensor | sends | Telemetry
Telemetry | travels over | MQTT
Telemetry | forms a | Time series
Deep sleep | saves power on a | Microcontroller
Schematic | becomes a | PCB
Datasheet | guides the | Schematic
PID controller | is a kind of | Closed-loop control
Closed-loop control | is a | Feedback loop
Servo | is controlled with | PWM
Sensor fusion | improves | Odometry
SLAM | uses | Odometry
CAD | exports an | STL / STEP
Firmware OTA | is the hardware version of | Deploy
Workflow automation | starts with a | Trigger
Trigger | can be a | Webhook
Approval step | keeps a | Human in the loop
Dry run | is safer than an instant | Deploy
Script | can become a | CLI
Two-way sync | needs | Data mapping
Fallback | supports | Uptime
CSV | is loaded by an | ETL
Progressive overload | is planned with | Periodization
Periodization | includes a | Deload
RPE | guides | Progressive overload
TDEE | is built on | BMR
Calorie deficit | is measured against | TDEE
Meal plan | is guided by | Macros
Symptom tracker | charts | Vital signs
FHIR | shares data between | EHR
Telehealth | needs | Encryption in transit
Adherence | is helped by a | Local notification
Learning objective | is checked by a | Formative assessment
Curriculum | sets a | Learning path
Spaced repetition | strengthens | Active recall
Spaced repetition | sends a | Push notification
Scaffolding | is like | Progressive disclosure
Difficulty curve | is the game version of | Adaptive learning
Completion rate | is the course version of | Retention
Rubric | works like | Acceptance criteria
Mortgage | is repaid on an | Amortization schedule
Mortgage | has an | APR
Down payment | sets the | LTV (loan-to-value)
Cap rate | uses | NOI
NOI | drops with the | Vacancy rate
Vacancy rate | is the rental version of | Occupancy rate
REIT | pays a | Dividend
Comps | support an | Appraisal
Property management | collects rent under a | Lease
Lease | is a kind of | Contract
NDA | is a kind of | Contract
Contract | ends through | Term and termination
Breach | leads to | Damages
Arbitration | is an alternative to | Mediation
Terms of service | is a | Contract
Limitation of liability | caps | Damages
Work for hire | decides who owns | Intellectual property
Intellectual property | includes | Copyright
Intellectual property | includes a | Patent
Intellectual property | includes a | Trademark
Job description | attracts candidates through | Sourcing
Applicant tracking system | manages the | Talent pipeline
Talent pipeline | works like a | Funnel
Structured interview | reduces | Unconscious bias
STAR method | answers a | Behavioral question
Attrition | is the employee version of | Churn
Career ladder | sets each | Salary band
Quantified achievement | strengthens a | Tailored resume
Mise en place | is the kitchen version of | Scaffold
Recipe scaling | changes the | Yield
Allergen | spreads by | Cross-contamination
Kitchen display system | receives orders from the | POS system
FIFO | protects | Shelf life
Menu engineering | raises | Gross margin
Table turnover | limits | Throughput
Itinerary | connects | Points of interest
Points of interest | come from | Geolocation search
Booking engine | reads the | Availability calendar
Booking engine | takes money through a | Payment gateway
Channel manager | prevents | Overbooking
Channel manager | does | Two-way sync
Dynamic pricing | raises | RevPAR
RevPAR | combines | ADR
RevPAR | depends on | Occupancy rate
Cancellation policy | decides the | Refund
Literature review | cites each | Primary source
Peer review | is the science version of a | Pull request
Hypothesis | leads to a | Null hypothesis
Simulation | runs a | Model
Fermi estimate | gives an | Order of magnitude
Reduced motion | is part of | Accessibility
WebGL / Three.js | can show a | Virtual tour
Floor plan | becomes a | Greybox
Prototype | is tested in a | Pilot study
