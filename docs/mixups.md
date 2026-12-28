# Mix-ups

Pairs of terms that sound alike or travel together, and how to tell them apart. Every term here has its own entry in [the field files](../fields).

## Building software

First | Second | How to tell them apart
---|---|---
Authentication | Authorization | Authentication checks who you are, like logging in. Authorization checks what you may do, like deleting a post.
Latency | Throughput | Latency is how long one request takes. Throughput is how many requests get handled per second.
Webhook | Polling | A webhook tells you when something happens. Polling means you keep asking whether it has.
API | SDK | An API is the set of requests a service accepts. An SDK is a code kit that makes sending them easier.
REST | GraphQL | REST usually gives each resource its own address. GraphQL lets one query list exactly the fields you want.
Monolith | Microservices | A monolith ships as one application. Microservices are small, separate services that can each ship alone.
Normalization | Denormalization | Normalization stores each fact once. Denormalization copies facts on purpose so reads are faster.
Replication | Sharding | Replication keeps copies of the same data on several servers. Sharding splits different rows across servers.
Primary key | Foreign key | A primary key identifies a row in its own table. A foreign key points to a row elsewhere, usually another table.
Revert | Rollback | A revert undoes a change in the code history. A rollback puts an earlier version back in production.
Monitoring | Observability | Monitoring watches for problems you expected. Observability lets you investigate ones you didn't.

## Screens and design

First | Second | How to tell them apart
---|---|---
Wireframe | Mockup | A wireframe is a rough layout, often gray boxes. A mockup shows the finished look, with colors and type.
Kerning | Tracking | Kerning adjusts the gap between two letters, like A and V. Tracking adjusts spacing across a whole run of text.
Modal | Popover | A modal blocks the page until you deal with it. A popover floats beside what you clicked and closes easily.
SSR | SSG | SSR builds a page when someone requests it. SSG builds pages ahead of time, before anyone visits.
Infinite scroll | Pagination | Infinite scroll loads more as you go down. Pagination splits results into numbered pages.
Native app | Hybrid app | A native app is built with the phone platform's own tools. A hybrid app is mostly web pages inside an app shell.

## Testing and security

First | Second | How to tell them apart
---|---|---
Unit test | Integration test | A unit test checks one small piece alone. An integration test checks that pieces work together, like code and database.
Smoke test | Regression test | A smoke test asks whether the basics run at all. A regression test asks whether something that worked still does.
XSS | CSRF | XSS runs an attacker's script in your page. CSRF tricks a logged-in browser into sending a request you didn't intend.
Encryption in transit | End-to-end encryption | In transit, data is protected on the way to the server. End-to-end, even the server in between can't read it.
Copyright | Trademark | Copyright protects creative work, like a song. A trademark protects signs that identify a seller, like a logo.

## Data, AI and research

First | Second | How to tell them apart
---|---|---
Precision | Recall | Precision: of the emails flagged as spam, how many were spam? Recall: of all the spam, how much was flagged?
Supervised learning | Unsupervised learning | Supervised learning trains on examples with known answers. Unsupervised learning looks for patterns without them.
Classification | Clustering | Classification sorts items into groups you already named. Clustering finds the groups itself.
RAG | Fine-tuning | RAG looks up documents and hands them to the model when it answers. Fine-tuning changes the model through extra training.
P-value | Effect size | A p-value says how surprising the data would be if there were no effect. Effect size says how big the effect is.
Literature review | Systematic review | A literature review surveys work on a topic. A systematic review follows a stated search method others can repeat.

## Money and business

First | Second | How to tell them apart
---|---|---
Revenue | Net profit | Revenue is all the money earned from sales. Net profit is what remains after every cost: $100 in, $80 out, $20 left.
Accounts receivable | Accounts payable | Receivable is money customers owe you. Payable is money you owe suppliers.
Budget | Forecast | A budget is what you plan to spend. A forecast is what you now expect to happen.
Burn rate | Runway | Burn rate is cash lost per month. Runway is the months left: $60,000 at $10,000 a month is six.
Upsell | Cross-sell | An upsell offers a better version, like a larger laptop. A cross-sell offers something extra, like a laptop bag.
Refund | Chargeback | The seller gives a refund. The buyer's bank forces a chargeback after the buyer disputes the payment.
Stock (share) | Bond | A stock makes you part owner of a company. A bond makes you a lender who is owed interest.
Market order | Limit order | A market order trades now at the best available price. A limit order trades only at your price or better.

## Work, words and law

First | Second | How to tell them apart
---|---|---
Mediation | Arbitration | A mediator helps both sides reach their own deal. An arbitrator hears both sides and decides, usually with binding effect.
Epic | User story | An epic is a large chunk of work, like checkout. A user story is one small need within it, like saving a card.
Voice | Tone | Voice is your steady personality in writing. Tone shifts with the moment, like gentler wording in an apology.
Formative assessment | Summative assessment | Formative assessment guides learning along the way, like a quick quiz. Summative assessment judges it at the end, like a final exam.
