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
Mesh | is wrapped with a texture by | UV mapping
UV mapping | places the | Texture
Topology | decides how well a mesh bends during | Rigging
Normal map | fakes detail without raising the | Polygon count
Ray tracing | computes true | Global illumination
Ambient occlusion | is a cheap stand-in for | Global illumination
Field of view | is the 3D version of | Focal length
Spring animation | replaces fixed | Easing
Stagger | spreads out a | 3d-motion-graphics/Transition
Anticipation | is a cartoon principle like | Squash and stretch
Squash and stretch | adds | Game feel
Scroll-triggered animation | must respect | Reduced motion
Lottie | plays back exported | Keyframe
Morphing | is easiest with an | SVG
SVG | stays sharper than a | Sprite sheet
LLM | is steered by a | Prompt
LLM | is a very large | Neural network
Temperature | changes how varied an answer is from an | LLM
Multimodal | combines text with | Computer vision
Supervised learning | needs a | Label
Unsupervised learning | includes | Clustering
Reinforcement learning | can train an | NPC
Regression model | predicts a | Forecast
Clustering | can automate | Segmentation
Feature | is an input to | Supervised learning
Train/validation/test split | reveals | Overfitting
Hyperparameter | is tuned on the validation part of a | Train/validation/test split
Inference | adds | Latency
ai-ml/Bias | often comes from | Selection bias
Action | runs after a | Trigger
Conditional logic | chooses which | Action
Batch processing | often runs as a | Cron job
Regex | is one tool for | Parsing
Parsing | turns raw text into | JSON
Browser automation | runs an | End-to-end test
Browser automation | can do | Web scraping
No-code / low-code | speeds up an | MVP
Bot | replies through an | API
Browser extension | asks for | App permissions
YAML | often configures | CI/CD
Markdown | is used to write | CLAUDE.md
Import / export | often uses | CSV
Integration | connects through an | API
Error notification | is the automation version of | Alerting
Log | is a simple form of | Logging
API | is made of many | Endpoint
SDK | wraps an | API
API versioning | follows ideas from | Semantic versioning
CORS | is often set in | Middleware
Middleware | is a common place for | Authorization
Timeout | triggers | Exponential backoff
Error handling | covers everything outside the | Happy path
Monolith | can be split into | Microservices
Microservices | often communicate in an | Event-driven
Serverless | can suffer a | Cold start
Event-driven | systems often rely on a | Queue
Separation of concerns | guides a | Refactor
Dependency injection | makes it easy to use a | Mock
Business model canvas | includes the | Value proposition
Competitive advantage | protects | Operating margin
SWOT | helps choose a | Competitive advantage
Pivot | follows failed | Validation
ARPU | is used to estimate | LTV
Term sheet | states the | Valuation
Term sheet | is a kind of | Letter of intent
LLC / limited company | limits personal | Liability
B2B / B2C | changes the | Go-to-market
Stakeholder | gets a role in a | RACI
Economies of scale | lower the unit | COGS
Outsourcing | is managed with a | SLA
Blockchain | agrees on new records through a | Consensus mechanism
Wallet | holds a | Private key
Gas fee | is lowered by a | Layer 2
crypto-web3/Token | has its supply set by | Tokenomics
Stablecoin | reduces | Volatility
NFT | is a unique kind of | crypto-web3/Token
Testnet | is the blockchain version of | devops-cloud/Staging
Consensus mechanism | can reward | Staking
DeFi | is built from | Smart contract
Slippage tolerance | limits | Slippage
Rug pull | is a risk in new | DeFi
Multisig | protects a | Wallet
Cold storage | keeps offline a | Private key
Missing values | are handled during | Data cleaning
Web scraping | feeds a | Data pipeline
Data warehouse | is filled by | ETL
Data dictionary | describes the | Schema
Pivot table | does | Aggregation
Mean vs median | differ when there is an | Outlier
Percentile | describes a | Distribution
Percentile | is used to report | Latency
Distribution | is drawn as a | Histogram
Box plot | shows each | Outlier
Confidence interval | narrows with a larger | Sample size
Seasonality | is a pattern in a | Time series
Seasonality | creates the | Shoulder season
Data visualization | fills a | Dashboard
Scatter plot | shows | stocks-investing/Correlation
Heatmap | shows patterns in | Event tracking
Sankey diagram | can draw a | Cash flow statement
NoSQL | is often chosen for easy | Sharding
One-to-many | is stored with a | Foreign key
Many-to-many | needs a join table with two of a | Foreign key
Denormalization | reverses | Normalization
Denormalization | avoids a slow | Join
databases/Constraint | enforces rules in the | Schema
Enum | is a kind of | databases/Constraint
Seed data | is the database version of a | Fixture
Deadlock | can block a | Transaction
ORM | can cause an | N+1 query
Connection pool | helps databases survive | Serverless
databases/Replication | improves | Uptime
databases/Replication | does not replace | Backup and restore
Sharding | is a form of | Horizontal scaling
White space | improves | Visual hierarchy
Typography | begins with a | Type scale
Line height | affects | Reading level
Kerning | adjusts pairs, unlike | Tracking
Accent color | belongs on the | CTA
Saturation | affects the | Color palette
Grid system | is often built with | CSS Grid
8-point spacing | is stored as | Design tokens
Alignment | follows the | Grid system
Corner radius | is stored as | Design tokens
Elevation | separates a | Modal
Negative space | is another name for | White space
Minimalism | relies on | White space
Brutalism | is the opposite of | Glassmorphism
Skeuomorphism | is the opposite of | Flat design
Skeuomorphism | uses familiar | Affordance
Bento grid | is built with | CSS Grid
Editorial layout | depends on | Typography
User flow | is drawn before the | Wireframe
Information architecture | shapes the | Navbar
Microcopy | follows the | Brand voice
Dark pattern | breaks genuine | Consent
Heuristic evaluation | is cheaper than | Usability testing
Repository | stores every | Commit
Commit | lives on a | Branch
Branch | is merged through a | Pull request
Merge conflict | blocks a | Pull request
Revert | undoes a | Commit
Semantic versioning | numbers each release in a | Changelog
Monorepo | holds many projects in one | Repository
Environment | is configured by an | Environment variable
Build | runs inside | CI/CD
Blue-green deployment | makes instant the | Rollback
Preview deployment | shows the result of a | Pull request
Domain and DNS | must be set before an | SSL/TLS certificate
SSL/TLS certificate | provides | Encryption in transit
Reverse proxy | can act as a | Load balancer
Infrastructure as code | can recreate an | Environment
Edge function | runs close to the user, like a | CDN
Logging | is one part of | Observability
Cross-sell | raises | AOV
Dropshipping | avoids holding stock but weakens | Gross margin
Last-mile delivery | finishes the | Fulfillment
RMA | leads to a | Refund
Authorization and capture | is handled by the | Payment gateway
Proration | adjusts | Recurring billing
3-D Secure | reduces a | Chargeback
Usage-based pricing | depends on accurate | Event tracking
Syllabus | summarizes the | Curriculum
Lesson plan | serves a | Learning objective
Prerequisite | is the learning version of a | Dependency
Backward design | starts from a | Learning objective
Backward design | is the teaching version of writing first the | Acceptance criteria
Bloom's taxonomy | helps write a | Learning objective
Differentiation | is part of good | Pedagogy
Microlearning | lowers | Cognitive load
Interleaving | strengthens | Active recall
Deliberate practice | depends on quick feedback, like a | Core loop
Feynman technique | exposes a | Misconception
Socratic method | builds | Metacognition
Worked example | is the first step of | Scaffolding
Mnemonic | speeds up | Active recall
Summative assessment | is scored with a | Rubric
Distractor | is built from a | Misconception
Question bank | supplies a | Formative assessment
Mastery learning | unlocks topics like a | Skill tree
LMS | imports courses as | SCORM
Cohort-based course | raises | Completion rate
Asynchronous learning | is the opposite of a live | Cohort-based course
Balance sheet | lists | Assets / liabilities
Cash flow statement | shows | Free cash flow
Revenue | is the top line of the | Income statement
EBITDA | starts from | Net profit
Chart of accounts | organizes the | General ledger
Accrual vs cash basis | changes when you record | Revenue
Accounts payable | affects | Working capital
Invoice | creates an | Accounts receivable
Budget | is checked against the | Forecast
ROI | ignores time, unlike | IRR
IRR | is the rate that makes zero the | NPV
Opportunity cost | is weighed in every | Trade-off
Emergency fund | is the personal version of | Runway
Tax deduction / credit | raises | Net profit
Sear | starts a | Braise
Sear | causes the | Maillard reaction
Saute | leaves browned bits to | Deglaze
Blanch | is often done ahead during | Meal prep
Deglaze | comes before you | Reduce
Emulsify | improves | Mouthfeel
Umami | is boosted by the | Maillard reaction
Proofing | depends on dough set by | Baker's percentage
Al dente | describes a | Mouthfeel
Baker's percentage | makes easy | Recipe scaling
Substitution | helps with a | Dietary restriction
Pantry staples | simplify a | Meal plan
Dietary restriction | may involve an | Allergen
Food safety temperature | limits the risk from | Cross-contamination
Covers | decide the | Prep list
Covers | are the restaurant version of | Occupancy rate
Front / back of house | are linked by the | Kitchen display system
86'd | is the restaurant version of a | Backorder
Ghost kitchen | removes the limit of | Table turnover
GDD | is the game version of a | PRD
Permadeath | defines a | Roguelike
Metroidvania | gates areas by | Player progression
Platformer | feels fairer with | Coyote time
Tower defense | relies on enemy | Pathfinding
Idle game | is built around a | Game economy
Battle royale | depends on | Matchmaking
Sandbox | often uses | Procedural generation
Deckbuilder | needs careful | Balancing
Game engine | provides the | Game loop
Tilemap | speeds up | Level design
Rigid body | needs | Collision detection
Raycast | checks what an enemy sees in a | Behavior tree
Coyote time | improves | Game feel
HUD | needs clear | Visual hierarchy
Parallax | adds depth to a | Platformer
Pay-to-win | damages | Balancing
gaming/Meta | shifts after a | Nerf / buff
AFK | players are removed during | Matchmaking
Early access | is the game version of a | product-project/Beta
Single-board computer | is more powerful than a | Microcontroller
GPIO | connects a | Sensor
Actuator | is the output partner of a | Sensor
Breadboard | tests a | Schematic
Pull-up resistor | steadies a | GPIO
Voltage regulator | is chosen from its | Datasheet
IoT | devices send | Telemetry
BLE | saves power for | IoT
I2C / SPI / UART | connect chips to a | Microcontroller
Edge computing | lowers | Latency
Parametric design | is done in | CAD
Tolerance | is set in | CAD
Infill | affects strength of a part that is | Load-bearing
Overhang and supports | are avoided through better | CAD
Degrees of freedom | are controlled one by one with an | Actuator
Sets and reps | are adjusted for | Progressive overload
1RM | sets the weight for | Sets and reps
Compound exercise | works more muscles than an | Isolation exercise
Hypertrophy | needs steady | Progressive overload
Training split | organizes each | Compound exercise
HIIT | pushes you into higher | Heart rate zones
HIIT | can improve | VO2 max
Mobility | work fits well into a | Deload
BMI | ignores muscle gained through | Hypertrophy
Micronutrients | complete the picture given by | Macros
Glycemic index | describes carbohydrates, one of the | Macros
Sleep hygiene | supports the | Circadian rhythm
Jet lag | disrupts the | Circadian rhythm
Chronic / acute | guides | Triage
Contraindication | is checked before setting a | Dosage
Dosage | is tracked for | Adherence
Triage | is the medical version of | Prioritization
Evidence-based | advice relies on a | Systematic review
Screening call | is an early stage of the | Talent pipeline
Work sample test | supports a | Structured interview
Culture add | helps avoid | Unconscious bias
Time to hire | is a | KPI
Offer letter | states the | Total compensation
Reference check | comes before the | Offer letter
Employee onboarding | is the workplace version of | Onboarding
One-on-one | is a good place for | SBI feedback
Performance review | can include | 360 feedback
Performance review | may lead to a | PIP
Employee engagement | reduces | Attrition
Headcount | drives the | Burn rate
Span of control | is visible in the | Org chart
Total compensation | can include | Equity
Exempt / non-exempt | affects the | Salary band
Contractor vs employee | matters when | Outsourcing
At-will employment | affects | Severance
PTO | is part of | Total compensation
Severance | may require a | Settlement
Transferable skills | belong in a | Tailored resume
Portfolio of work | gives proof, like | Social proof
Informational interview | is the career version of | Customer discovery
Negotiation anchor | shifts the final | Salary band
Offer, acceptance, consideration | form a | Contract
Clause | is one part of a | Contract
Party | signs a | Contract
Remedy | follows a | Breach
Warranty | can be limited by | Limitation of liability
Force majeure | excuses a | Breach
Governing law | works together with | Jurisdiction
Non-compete | may appear in an | Offer letter
Assignment | transfers a | Contract
Severability | is one of the | Boilerplate clauses
Redline | is the contract version of a | Diff
Letter of intent | comes before a | Contract
Liability | can come from | Negligence
Negligence | can lead to | Damages
Plaintiff / defendant | exchange evidence in | Discovery
Burden of proof | usually falls on the plaintiff in | Plaintiff / defendant
Statute of limitations | sets a legal | Timebox
Jurisdiction | decides which | Precedent
Injunction | can stop a | Breach
Settlement | can be reached through | Mediation
Cease and desist | often protects a | Trademark
Compliance | may include | GDPR
Compliance | is supported by an | Audit log
Due process | makes fair a | PIP
Fiduciary duty | requires avoiding a | Conflict of interest
Power of attorney | is a kind of | Authorization
USP | sharpens the | Positioning
Segmentation | improves a | Drip campaign
Omnichannel | depends on one consistent | Brand voice
Referral program | creates a | Viral loop
Viral loop | lowers | CAC
North star metric | sits above every | KPI
AARRR | describes a | Funnel
Long-tail keyword | comes from | Keyword research
Meta description | affects | CTR
Backlink | improves | SEO
Schema markup | changes how a page looks in the | SERP
Sitemap | helps | SEO
Canonical URL | prevents duplicates in the | SERP
CPC / CPM | affect | ROAS
Lookalike audience | is based on your | ICP
Content calendar | schedules each | Content pillar
UGC | works as | Social proof
Affiliate marketing | pays for sales tracked with | UTM parameters
Native app | can feel smoother than a | Hybrid app
Cross-platform | shares code across apps, like a | Monorepo
Hybrid app | wraps a web app, unlike a | PWA
Simulator / emulator | can't fully test | Haptic feedback
Bundle ID | is required for | Code signing
Minimum OS version | limits the | Target market
Tab bar | is the mobile version of a | Navbar
Bottom sheet | is the mobile version of a | Drawer
Navigation stack | works like | Breadcrumbs
Swipe action | needs another way in for | Accessibility
Pull to refresh | triggers a new | Query
Safe area | keeps clear every | Touch target
Touch target | is part of | Accessibility
Splash screen | covers a | Cold start
Home screen widget | stays fresh through | Background sync
Universal link / App Link | is the mobile version of a | Deep link
Biometric authentication | unlocks a | Passkey
Geofencing | triggers a | Local notification
Background sync | supports | Offline-first
TestFlight | runs a | product-project/Beta
Code signing | comes before | App review
OTA update | avoids waiting for | App review
Crash reporting | collects each | Stack trace
MoSCoW | is a method of | Prioritization
Persona | is used in a | Customer journey map
Customer journey map | marks each | Pain point
NPS | can warn of | Churn
product-project/Beta | is planned on the | Roadmap
Changelog | announces each | Deploy
Sunset | can cause | Churn
Agile | plans work in a | Sprint
Kanban | makes visible each | Blocker
Deliverable | is listed in a | Statement of work
Story points | measure | Velocity
RACI | names who owns each | Deliverable
Risk register | is the project version of a | Threat model
Timebox | limits a | Sprint
Listing | is shared through an | MLS
Listing | looks better after | real-estate/Staging
Fixed / adjustable rate | changes the monthly cost of a | Mortgage
Pre-approval | comes before a | Mortgage
Home equity | grows along the | Amortization schedule
Contingency | protects the buyer during | Due diligence
Due diligence | includes a | Title search
Closing costs | are paid on top of the | Down payment
Title search | comes before transferring the | Deed
Escrow (property) | holds the | Down payment
Security deposit | is defined in the | Lease
Tenant screening | must avoid | Unconscious bias
Cash-on-cash return | is a property version of | ROI
Rent roll | supports the | NOI
House flipping | depends on the | ARV
ARV | is estimated from | Comps
Short-term rental | earns by | Occupancy rate
Short-term rental | may be limited by | Zoning
Building permit | must respect | Zoning
Square footage | is used to adjust | Comps
Easement | is found during a | Title search
HOA | can restrict a | Short-term rental
Research question | leads to a | Hypothesis
Independent / dependent variable | are named in the | Hypothesis
Controlled variable | reduces the effect of a | Confounder
Randomization | creates a fair | Control group
Double-blind | limits the | Placebo effect
Falsifiable | is what a scientist requires of a | Hypothesis
Observational study | can't prove cause, see | Correlation vs causation
Longitudinal study | works like a | Cohort analysis
Qualitative / quantitative | data come from | Usability testing
Statistical power | depends on | Sample size
Error bars | can show a | Confidence interval
Accuracy vs precision | separates | Systematic / random error
Significant figures | should match the | Tolerance
Publication bias | distorts a | Meta-analysis
Meta-analysis | combines results found by a | Systematic review
Preprint | has not passed | Peer review
Abstract | is the paper version of an | Elevator pitch
Methodology | makes possible | science-research/Replication
Citation style | formats each | Primary source
DOI | is a permanent | Deep link
Conflict of interest | is checked in | Peer review
Informed consent | is required for | Ethics approval (IRB)
Equilibrium | is held by a | Feedback loop
Half-life | affects the timing of a | Dosage
Catalyst | removes a chemical | Bottleneck
Dimensional analysis | works like | Type checking
Vulnerability | is found with a | Threat model
CSRF | abuses a logged-in | Session
Key rotation | is part of | Secrets management
Dependency vulnerability | is a kind of | Vulnerability
Encryption at rest | protects a | Backup and restore
End-to-end encryption | goes further than | Encryption in transit
MFA | strengthens | Authentication
Data retention | limits stored | PII
Privacy policy | explains | Data retention
Open-source license | grants rights under | Copyright
MIT license | is a permissive | Open-source license
Copyleft | is a stricter kind of | Open-source license
Indemnity | shifts | Liability
Stock (share) | represents | Equity
Bond | is often less risky than a | Stock (share)
ETF | often tracks the same market as an | Index fund
Ticker symbol | identifies a | Stock (share)
Market capitalization | is the public version of | Valuation
Portfolio | is spread out by | Diversification
Dollar-cost averaging | softens | Volatility
Liquidity | narrows the | Bid-ask spread
Bull / bear market | changes the | Drawdown
IPO | causes | Dilution
Stock split | changes the price but not the | Market capitalization
Revenue growth | is a key input to a | DCF
Operating margin | is read from the | Income statement
Return on equity | is part of | Fundamental analysis
Debt-to-equity | measures financial | Leverage
Earnings guidance | is a company's own | Forecast
Market order | can suffer | Slippage
Limit order | avoids | Slippage
Bid-ask spread | is a hidden trading cost, like | Expense ratio
Volume | signals | Liquidity
Technical analysis | reads a | Candlestick chart
RSI | is an indicator in | Technical analysis
Support / resistance | is an idea from | Technical analysis
Short selling | uses | Leverage
Futures | can be used as a | Hedge
CAGR | measures | Compound interest
stocks-investing/Beta | compares a stock with a | Benchmark
Alpha | is return beyond | stocks-investing/Beta
Integration test | sits between a | Unit test
Integration test | is narrower than an | End-to-end test
TDD | starts with a | Unit test
Mock | isolates a | Unit test
Fixture | prepares data for a | Unit test
Assertion | checks | Expected vs actual
Flaky test | is often caused by a | Race condition
Snapshot test | catches a | Regression
Visual regression | catches a | Layout shift
UAT | checks the | Acceptance criteria
QA | follows | Reproduction steps
Minimal reproducible example | helps find the | Root cause
Stack trace | points toward the | Root cause
testing-debugging/Breakpoint | pauses inside an | Infinite loop
Null / undefined error | is prevented by | Type checking
Off-by-one error | is caught by testing each | Edge case
Memory leak | slowly lowers the | Frame rate (FPS)
Profiling | finds the | Bottleneck
Linter | runs in a | vibecoding/Hook
Linter | enforces | Codebase conventions
Heisenbug | may disappear at a | testing-debugging/Breakpoint
Layover / stopover | is a gap in the | Itinerary
Open-jaw ticket | suits | Slow travel
Codeshare | flights appear in a | GDS
Red-eye | worsens | Jet lag
Visa on arrival | is checked along with the | Travel advisory
Shoulder season | brings lower prices through | Dynamic pricing
Carry-on allowance | limits packing for an | Itinerary
Off the beaten path | describes quieter | Points of interest
Per diem | is a daily | Budget
OTA (travel) | is a travel | Marketplace
PMS | connects to a | Channel manager
Minimum stay | is set in the | Availability calendar
No-show | is discouraged by a | Cancellation policy
Turnover (rooms) | is the hotel version of | Table turnover
Amenities | work as filters in | Faceted search
Concierge | improves the | Guest experience
Guest experience | is measured with | NPS
All-inclusive / half board | works like a | Bundle
Upselling at check-in | is a kind of | Upsell
Ground handler (DMC) | is a form of | Outsourcing
Sustainable tourism | often favors | Slow travel
vibecoding/Constraint | shapes the | Spec
Trade-off | is explained in a good | Spec
Prompt | is clearer with | Few-shot examples
Output format | can be guaranteed with | Structured output
Prompt chaining | is a simple form of | Workflow automation
Plan mode | protects the | Scope
vibecoding/Hook | is a coding-tool | Trigger
Boilerplate | is generated by a | Scaffold
Codebase conventions | are written in | CLAUDE.md
Hardcoded | values belong in an | Environment variable
Placeholder | is acceptable in a | Wireframe
Idiomatic | code follows | Codebase conventions
Aspect ratio | is chosen before drawing the | Storyboard
Low angle / high angle | is noted in the | Shot list
Dutch angle | signals | Conflict
Leading lines | support | Visual hierarchy
Focal length | affects | Depth of field
Exposure | is affected by | ISO
Shutter speed | affects | Exposure
Chiaroscuro | relies on strong | Contrast ratio
Jump cut | speeds up | Pacing
Match cut | is the film version of | Morphing
J-cut / L-cut | smooth a | writing-content/Transition
Montage | compresses | Pacing
Tracking shot | is planned in the | Storyboard
Dolly / pan / tilt | is the camera version of | Degrees of freedom
Frame rate | limits usable | Shutter speed
Lower third | follows the | Style guide
BPM | sets the speed of a | Montage
Key and scale | limit the choice of | Chord progression
Mixing | comes before | Mastering
EQ | is a tool for | Mixing
Compression | is a tool for | Mixing
Reverb | is added during | Mixing
Foley | is added under | B-roll
Sample rate | affects audio like | Bitrate
Navbar | collapses into a | Hamburger menu
Drawer | can hold a | Hamburger menu
Toast | confirms an | Optimistic UI
Tooltip | explains an icon with | Microcopy
Popover | holds more than a | Tooltip
Accordion | is a form of | Progressive disclosure
Carousel | often hides content, unlike a | Bento grid
Breadcrumbs | reflect the | Information architecture
Tabs | keep the open view in a | Deep link
Combobox | should | Debounce
web-frontend/Badge | draws the eye with an | Accent color
Command palette | gives keyboard users better | Accessibility
Form validation | is not a substitute for | Input sanitization
Drag and drop | moves cards on a | Kanban
Sticky positioning | keeps in view the | Navbar
Props | configure a | Component
State | is shared through | State management
SSG | pairs well with a | CDN
Flexbox | handles one direction, unlike | CSS Grid
Z-index | decides what covers a | Modal
Overflow | often breaks | Responsive design
Voice | is steadier than | Tone
Register | is chosen for the | Audience
Audience | decides the | Reading level
Thesis | anchors the | Outline
Inverted pyramid | begins with the | Lede
Active voice | makes writing more | Concise
Jargon | raises the | Reading level
Paraphrase | still needs a | Citation style
Copyediting | applies the | Style guide
Developmental edit | comes before | Copyediting
Angle | shapes the | Headline
AIDA | follows the stages of a | Funnel
PAS | starts with a | Pain point
Objection handling | belongs on a | Landing page
Tagline | condenses the | Positioning
Elevator pitch | condenses the | Pitch deck
Boilerplate (company) | closes a press text in the | Brand voice
Premise | is the story version of a | Value proposition
Conflict | raises the | Stakes
Point of view | limits what the reader knows, like | Field of view
Show, don't tell | creates | Subtext
Pacing | controls attention like a | Difficulty curve
Foreshadowing | prepares the reader, like | Anticipation
Trope | is a story | Boilerplate
Verse | tells the story that leads to the | Chorus
Chorus | often carries the song's | marketing-growth/Hook
Pre-chorus | builds tension before the | Chorus
Bridge | gives contrast before the final | Chorus
Drop | pays off the listener's | Anticipation
Time signature | sets how many beats fill a | Bar (measure)
Bar (measure) | lasts a time set by the | BPM
Syncopation | plays against the pulse of the | Time signature
Melody | is usually built from a | Key and scale
Harmony | supports the | Melody
Arpeggio | spreads out one chord of a | Chord progression
Transpose | changes the | Key and scale
DAW | records and edits | MIDI
DAW | exports audio at a chosen | Sample rate
MIDI | is edited in a | Piano roll
Quantize | tightens the timing of | MIDI
Swing | loosens a beat after you | Quantize
Note velocity | is stored for every note in | MIDI
Audio interface | sends microphone sound to the | DAW
Gain staging | prevents | Clipping
Overdub | stays in time with a | Click track
Comping | comes before | Mixing
Click track | ticks at the song's | BPM
Synthesizer | makes its raw tone with an | Oscillator
Oscillator | is shaped by a | Low-pass filter
Low-pass filter | cuts treble like a simple | EQ
ADSR envelope | shapes each note of a | Synthesizer
LFO | can sweep a | Low-pass filter
Sampling | can require permission because of | Copyright
Drum machine | loops a pattern at a set | BPM
Stem | gives a remixer separate parts for | Mixing
Panning | separates instruments during | Mixing
Sidechain | often triggers | video-audio-photo/Compression
Delay (echo) | adds depth alongside | Reverb
Automation lane | works like a | Keyframe
Clipping | is held back by a | Limiter
Limiter | is a common last step in | Mastering
LUFS | gives a loudness target for | Mastering
Reference track | gives your mix a | Benchmark
Event brief | sets the event's | Budget
Event brief | plays the same role as a | PRD
Event format | is chosen in the | Event brief
Hybrid event | depends on good | AV
Run of show | is an event's version of a | Runbook
Sponsorship package | often uses | Tiered pricing
Early bird pricing | is a simple kind of | Dynamic pricing
Save the date | goes out before asking for an | RSVP
RSVP | decides the | Catering headcount
RSVP | reduces the surprise of a | No-show
Attrition clause | applies to a hotel | Room block
Contingency plan | answers each item in the | Risk register
Site visit | confirms a venue's | Capacity
Capacity | limits the number of | Banquet rounds
Room block | uses up a hotel's | Occupancy rate
Vendor | may have to show a | Certificate of insurance
RFP | invites a price from each | Vendor
Technical rider | lists a performer's | AV
Load-in / load-out | is timed in the | Run of show
Catering headcount | drives | Recipe scaling
Certificate of insurance | gives a venue evidence of cover for | Liability
Event permit | is part of legal | Compliance
Seating chart | starts from each | RSVP
Theater / classroom seating | changes a room's | Capacity
Banquet rounds | are numbered on the | Seating chart
Breakout session | suits | Theater / classroom seating
Keynote | needs a clear | Thesis
Panel discussion | often follows the | Keynote
Emcee (MC) | keeps the audience on the | Run of show
Icebreaker | warms people up for a | Breakout session
Green room | is where speakers wait before the | Keynote
Registration desk | shapes the first | Guest experience
Walkthrough | tests the | Run of show
Walkthrough | is an event's | Dry run
Cue sheet | adds exact light and sound cues to the | Run of show
AV | is operated from a | Cue sheet
Crowd flow | improves by removing the | Bottleneck
Day-of coordinator | puts into action the | Contingency plan
Strike | is scheduled at the end of the | Run of show
Post-event survey | can measure | NPS
Post-event survey | feeds the | Retrospective
Site plan | must respect | Zoning
Elevation drawing | is one sheet of a | Blueprint
Section drawing | reveals heights missing from a | Floor plan
Blueprint | is drawn to a | Drawing scale
Drawing scale | turns paper lengths into real | Square footage
BIM | adds building data to | CAD
As-built drawings | record every | Change order
Massing | is the building version of a | Greybox
Circulation | should follow a natural path, like a | User flow
Open plan | often requires replacing a wall with a | Beam
Vernacular architecture | often relies on | Passive solar design
Adaptive reuse | may need a change of | Zoning
Foundation | carries the weight of every wall that is | Load-bearing
Footing | is the lowest part of a | Foundation
Beam | can hold up each | Joist
Joist | carries the floor's | Dead load / live load
Truss | spans further than a simple | Joist
Cantilever | is often held up by a one-ended | Beam
Dead load / live load | determines the size of a | Footing
Reinforced concrete | reaches its strength through | Curing
Curing | adds waiting time to the | Critical path
Drywall | goes up after inspection of the | Rough-in
Cladding | is the outer layer of the | Building envelope
Building envelope | fails at a | Thermal bridge
R-value | is undermined by a | Thermal bridge
Vapor barrier | controls moisture in the | Building envelope
Flashing | seals joints in the | Cladding
HVAC | works less when the walls have a high | R-value
Passive solar design | reduces the need for | HVAC
Daylighting | works best when planned with | Passive solar design
General contractor | hires each | Subcontractor
General contractor | often applies for the | Building permit
Subcontractor | is usually paid as a business, as in | Contractor vs employee
Building code | is enforced through the | Building permit
Bid / tender | is priced from a | Quantity takeoff
Bid / tender | often answers an | RFP
Quantity takeoff | produces a | BOM
Change order | controls | Scope creep
Rough-in | is checked against the | Building code
Punch list (snag list) | is finished before release of the | Retainage
Punch list (snag list) | works like a final | Backlog
Retainage | protects the owner like a | Security deposit
Silhouette | is the clothing version of | Massing
Capsule wardrobe | is an outfit form of | Minimalism
Haute couture | often shapes cloth by | Draping
Ready-to-wear | relies on a | Size chart
Collection | is presented in a | Lookbook
Collection | often begins with a | Moodboard
Lookbook | is photographed from a | Shot list
Colorway | is sold as a | Product variant
Colorway | applies a | Color palette
Fast fashion | depends on short | Lead time
Trend forecasting | informs the next | Collection
Dress code | belongs on the invitation with the | RSVP
Woven / knit | affects how much garment | Ease
GSM (fabric weight) | affects | Drape
Drape | changes a garment's | Silhouette
Grainline | is marked on a | Sewing pattern
Bias cut | runs diagonal to the | Grainline
Selvage | runs parallel to the | Grainline
Fiber content | is listed in the | Tech pack
Denier | measures yarn, while cloth is measured by | GSM (fabric weight)
Interfacing | reduces a fabric's | Drape
Deadstock fabric | can help a small brand avoid a mill's | MOQ
Sewing pattern | includes a | Seam allowance
Seam allowance | leaves room for later | Alterations
Dart | removes extra | Ease
Pleat | adds fullness to a | Silhouette
Hem | is one of the most common | Alterations
Serger (overlock machine) | finishes the edge of a | Seam allowance
Muslin (toile) | is a garment's | Prototype
Draping | can produce a | Sewing pattern
Tech pack | is a garment's | Spec
Tech pack | includes a | BOM
Tech pack | states each measurement's | Tolerance
Grading | turns one size into a full | Size chart
Size chart | helps prevent a | RMA
Fit model | tries on the | Pre-production sample
Pre-production sample | protects the full run, like | UAT
MOQ | ties up | Working capital
Cut and sew | starts from a | Sewing pattern
Sell-through rate | shows when to take a | Markdown (price)
Markdown (price) | lowers | Gross margin
Text-to-video | starts from a | Prompt
Text-to-video | can draft clips for a | Storyboard
Image-to-video | animates a frame from a | Storyboard
First and last frame | works like two | Keyframe
Reference image | helps maintain | Character consistency
Character consistency | depends on | Temporal consistency
Negative prompt | pairs with | Guidance scale (CFG)
Guidance scale (CFG) | shapes how a prompt drives | Text-to-video
Random seed | lets you repeat a | Text-to-video
Temporal consistency | keeps motion smooth across | Frame rate
Establishing shot | opens a scene as a | Wide / medium / close-up shot
Rack focus | shifts a shallow | Depth of field
Blocking | is planned before the | Shot list
Over-the-shoulder shot | pairs with | Shot/reverse shot
POV shot | puts the viewer in a character's | Point of view
Whip pan | acts as a fast | 3d-motion-graphics/Transition
180-degree rule | preserves direction across | Shot/reverse shot
Match on action | complements a | Match cut
Eyeline match | supports the | 180-degree rule
Lip sync | aligns mouth motion with | Voiceover
Diegetic sound | includes on-screen | Foley
Picture-in-Picture (PiP) | lets video float outside a | SPA
Perceived performance | is improved by a | Skeleton screen
Live region | helps dynamic status meet | Accessibility
View Transition API | animates state swaps using a smooth | 3d-motion-graphics/Transition
View Transition API | should respect | Reduced motion
@starting-style | gives first-display animations to a | Popover
CSS custom properties | implement | Design tokens
oklch() | helps build a high-contrast | Color palette
oklch() | makes it easier to keep a consistent | Contrast ratio
:focus-visible | shows clear keyboard indicators for | Accessibility
Canvas API | draws a 2D | Particle system
requestAnimationFrame | paces smooth | Frame rate
Web Audio API | powers an in-browser | VU meter
AnalyserNode | reads live levels inside the | Web Audio API
AnalyserNode | can drive a | Canvas API
Interim results | reduce waiting lag on live | Voice activity detection (VAD)
VU meter | confirms input levels before | Push-to-talk (PTT)
Voice activity detection (VAD) | can trigger hands-free | Barge-in
Barge-in | immediately interrupts | Text-to-speech
Push-to-talk (PTT) | offers a manual alternative to | Voice activity detection (VAD)
linear() easing | creates a pure-CSS | Spring animation
Follow-through and overlapping action | adds natural settle to a | Microinteraction
