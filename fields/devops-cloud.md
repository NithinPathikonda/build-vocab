# Deployment, DevOps and cloud

## Git and code flow

Term | What it means | What you might say without it | Say this to Claude
---|---|---|---
Repository | Project folder with its full history | "where the code lives" | Set up a repository with a README and .gitignore.
Commit | Saved snapshot of changes | "save it" | Commit this in small, logical commits.
Branch | Separate line of work | "try it without breaking" | Do this on a new branch.
Merge conflict | Two edits to the same lines | "git is yelling" | Resolve this merge conflict and explain what you kept.
Pull request | Proposal to merge changes | "let them review" | Open a pull request with a summary and test steps.
Revert | Undo a commit with a new one | "go back" | Revert the last commit without rewriting history.
Semantic versioning | Major.minor.patch numbering | "v1.2.3" | Bump the version by semantic versioning.
Monorepo | Several projects in one repository | "keep it together" | Set up a monorepo for web, mobile and shared code.

## Shipping

Term | What it means | What you might say without it | Say this to Claude
---|---|---|---
Deploy | Put the app where users reach it | "put it online" | Deploy this to a host with a free tier and list the steps.
Environment | A separate running copy: dev, staging, production | "a test version" | Set up staging and production environments.
Staging | Copy of production for final checks | "check before live" | Deploy to staging first.
Environment variable | Setting stored outside code | "where to put the key" | Move secrets to environment variables and add .env.example.
CI/CD | Automatic testing and deployment | "deploy when I push" | Add CI/CD that tests every PR and deploys main.
Build | Turning source into what runs | "npm run build fails" | Fix the build and explain the error.
Rollback | Return to the last good version | "undo the update; go back to the previous release" | Give me a one-command rollback.
Feature flag | Switch to turn features on or off | "only show some people" | Put the new editor behind a feature flag.
Canary release | Release to a few users first | "try on 5%" | Do a canary release to 5% of traffic.
Blue-green deployment | Switching between two full copies | "no downtime" | Use blue-green deployment for this release.
Preview deployment | Temporary live link for each change | "show me a link" | Enable preview deployments for every PR.

## Infrastructure

Term | What it means | What you might say without it | Say this to Claude
---|---|---|---
Domain and DNS | The name, and the system pointing it at a server | "my own .com" | Give me the DNS records to point my domain at this host.
SSL/TLS certificate | Enables https encryption | "not secure warning" | Set up automatic TLS certificates.
CDN | Copies files close to users | "slow in other countries" | Serve images through a CDN.
Load balancer | Spreads traffic over servers | "share the traffic" | Put a load balancer in front of two instances.
Reverse proxy | Server that forwards requests to apps | "nginx thing" | Configure a reverse proxy for both apps.
Container | App packed with all it needs | "works on my machine" | Write a Dockerfile with a multi-stage build.
Orchestration | Managing many containers | "Kubernetes" | Is orchestration needed here, or is one server enough?
Infrastructure as code | Servers defined in files | "set it up again the same" | Write this as infrastructure as code in Terraform.
Autoscaling | Adding capacity automatically | "if it goes viral" | Configure autoscaling with a maximum so costs stay capped.
Object storage | Storage for files and images | "where uploads go" | Store uploads in object storage using signed URLs.
Edge function | Code run near the user | "make it faster everywhere" | Move the redirect logic to an edge function.
Cold start | Delay when idle code wakes | "first load is slow" | Reduce the cold start time.

## Keeping it running

Term | What it means | What you might say without it | Say this to Claude
---|---|---|---
Logging | Recording what happened | "what went wrong?" | Add structured logging with a request ID.
Monitoring | Watching health over time | "is it up?" | Set up monitoring for uptime and error rate.
Alerting | Being told when limits are crossed | "message me if it breaks" | Alert when errors exceed 2% for 5 minutes.
Observability | Logs, metrics and traces together | "can't tell what's going on" | Add observability with tracing across services.
Uptime | Share of time the service works | "always online" | What would 99.9% uptime require here?
SLA | Promised service level | "a guarantee" | Draft an SLA with uptime and response times.
Runbook | Steps for handling an incident | "what to do if it dies" | Write a runbook for a database outage.
Postmortem | Blameless write-up after a failure | "what happened" | Write a postmortem: timeline, root cause, actions.
