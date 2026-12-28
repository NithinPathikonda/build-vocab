# Backend and APIs

## APIs

Term | What it means | What you might say without it | Say this to Claude
---|---|---|---
API | Way for programs to talk to each other | "connect to their data" | Use the weather provider's API and cache results for 10 minutes.
Endpoint | One address in an API | "the link that returns users" | Add a GET /users/:id endpoint.
REST | API style built on resources and HTTP verbs | "normal API" | Design a REST API for orders with proper status codes.
GraphQL | API where the client picks its fields | "get only what I need" | Expose this through GraphQL and avoid N+1 queries.
Webhook | A service calls you when something happens | "tell me when they pay" | Handle the payment webhook and verify its signature.
Polling | Repeatedly asking for updates | "keep checking" | Poll the job status every 5 seconds until it finishes.
WebSocket | Open two-way live connection | "live chat" | Use WebSockets for chat, with automatic reconnect.
Server-sent events | One-way live stream from the server | "text typing out live" | Stream the response with server-sent events.
Payload | The main data in a request or response | "the stuff you send" | Validate the payload and return 400 with field errors.
Status code | Number that gives the result, like 404 | "error number" | Return the correct status code for each failure.
Rate limiting | Cap on requests over time | "stop spam; stop one user hammering the server" | Rate limit login to 5 attempts per minute per IP.
API key | Secret identifying the caller | "the password for the API" | Read the API key from an environment variable, never from code.
SDK | Ready-made toolkit for building with a service | "their official code" | Use the official SDK instead of raw HTTP calls.
API versioning | Changing an API without breaking users | "old apps stopped working" | Version the API under /v1 and keep it backward compatible.
CORS | Browser rule on cross-origin requests | "blocked by CORS" | Fix CORS by allowing only my frontend's origin.

## Server concepts

Term | What it means | What you might say without it | Say this to Claude
---|---|---|---
Middleware | Code that runs between request and handler | "check on every page" | Add auth middleware to all /admin routes.
Authentication | Proving who you are | "login" | Add authentication with email magic links.
Authorization | What you're allowed to do | "only admins can" | Add authorization so users can edit only their own posts.
Session | Server's memory of a logged-in user | "keep me logged in" | Use sessions in httpOnly cookies that last 30 days.
JWT | Signed token carrying identity | "login token" | Issue short-lived JWTs with refresh tokens.
OAuth | Granting access through another account | "login with Google" | Add Google sign-in with OAuth and PKCE.
Background job | Work done outside the request | "it takes too long" | Move the PDF export to a background job.
Queue | Line of jobs waiting to run | "one after another" | Put emails on a queue with three retries.
Cron job | Task that runs on a schedule | "every day at 9" | Add a cron job that sends the digest at 09:00 in the user's timezone.
Idempotency | Repeating has the same effect as once | "it charged twice" | Make the payment endpoint idempotent with an idempotency key.
Race condition | Bug that depends on timing | "sometimes it breaks" | Two users can book the same seat. Fix the race condition.
Exponential backoff | Waiting longer between each retry | "keep trying" | Retry failures with exponential backoff and jitter.
Timeout | Give up after a set time | "it hangs forever" | Add a 10-second timeout to every outside call.
Error handling | Dealing with failures on purpose | "it crashes" | Add error handling: clear user message, full detail in logs.
Caching | Keeping results to reuse | "why load it again?" | Cache this response for 5 minutes and invalidate on update.
Multi-tenancy | One app safely serving many customers | "each company sees its own" | Make it multi-tenant with row-level isolation.

## Architecture

Term | What it means | What you might say without it | Say this to Claude
---|---|---|---
Monolith | One application deployed together | "everything in one app" | Keep it a monolith with clear modules.
Microservices | Many small services | "split it up" | Tell me whether microservices are justified here before splitting.
Serverless | Code run on demand without managing servers | "no server" | Deploy this as a serverless function.
Event-driven | Parts react to published events | "when X happens do Y" | Make it event-driven: publish order.created and let email subscribe.
Separation of concerns | Each part has one job | "it's all in one file" | Separate the UI, business logic and data access.
Dependency injection | Passing in what code needs | "hard to test" | Use dependency injection so the mailer can be faked in tests.
Latency | Time until a response | "it's slow" | Measure p95 latency and fix the slowest step.
Throughput | Work handled per second | "can it handle many users?" | Estimate throughput at 1,000 concurrent users.
Horizontal scaling | Adding more machines | "more traffic" | Make the app stateless so it can scale horizontally.
