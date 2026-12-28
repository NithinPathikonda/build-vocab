# Security, privacy and legal

## Protecting an app

Term | What it means | What you might say without it | Say this to Claude
---|---|---|---
Threat model | Who might attack and how | "is it safe?" | Write a threat model for this app and rank the risks.
Vulnerability | Weakness that can be exploited | "can it be hacked?" | Review this code for vulnerabilities and show the fix for each.
OWASP Top 10 | Standard list of major web risks | "common hacks" | Audit this app against the OWASP Top 10.
SQL injection | Input that runs as a database command | "hacking the form" | Use parameterized queries to prevent SQL injection.
XSS | Input that runs as script in a browser | "someone posted code" | Escape user content to prevent XSS.
CSRF | Tricking a browser into sending a request | "fake request" | Add CSRF protection to state-changing routes.
IDOR | Seeing others' data by changing an ID | "changed the number in the URL" | Check every route for IDOR.
Input sanitization | Cleaning untrusted input | "clean what they type" | Validate and sanitize all input on the server.
Prompt injection | Text that hijacks an AI's instructions | "users trick my bot" | Harden this bot against prompt injection and limit its tools.
Least privilege | Only the access that's needed | "don't give full access" | Apply least privilege to these permissions.
Secrets management | Safe storage of keys | "leaked my key" | Scan the repo for secrets and move them to a secrets manager.
Key rotation | Replacing keys regularly | "change the password" | My key leaked. List the rotation steps in order.
Brute force | Guessing until it works | "trying passwords" | Protect login from brute force.
Dependency vulnerability | Flaw in a library you use | "npm audit warnings" | Fix high-severity dependency vulnerabilities without breaking changes.

## Protecting data

Term | What it means | What you might say without it | Say this to Claude
---|---|---|---
Hashing | One-way scramble | "hide passwords" | Hash passwords with Argon2id.
Salt | Random value added before hashing | "same password same hash" | Confirm each password hash has a unique salt.
Encryption at rest | Stored data is encrypted | "lock the database" | Enable encryption at rest.
Encryption in transit | Data encrypted while moving | "https" | Force encryption in transit everywhere.
End-to-end encryption | Only the two ends can read it | "like WhatsApp" | Design end-to-end encryption using a vetted library.
MFA | Extra proof beyond a password | "code on my phone" | Add MFA with an authenticator app and recovery codes.
Passkey | Passwordless sign-in using your device | "login with fingerprint" | Add passkeys with an email fallback.
RBAC | Permissions by role | "admin, editor, viewer" | Implement RBAC with three roles.
PII | Data that identifies a person | "personal info" | List all PII we store and why we need it.
Data minimization | Collect only what's needed | "don't ask for everything" | Apply data minimization to this form.
Data retention | How long data is kept | "delete old stuff" | Set a 90-day retention policy for logs.

## Legal terms to know (confirm with a lawyer)

Term | What it means | What you might say without it | Say this to Claude
---|---|---|---
Terms of service | Rules users agree to | "the legal page" | Draft terms of service for me to take to a lawyer.
Privacy policy | What data you collect and why | "the privacy page" | Draft a privacy policy from the data this code actually collects.
GDPR | EU data protection law | "European users" | List what GDPR likely requires for this app.
Consent | Freely given permission for data use | "cookie popup" | Build a consent banner where rejecting is as easy as accepting.
Copyright | Rights over creative work | "can I use this image?" | Find images with licenses that allow commercial use.
Trademark | Protected brand name or logo | "is the name taken?" | How do I search for trademark conflicts with this name?
Open-source license | Terms for reusing code | "is it free to use?" | Check our dependency licenses for conflicts with commercial use.
MIT license | Permissive: reuse with notice kept | "let anyone use it" | Add an MIT license.
Copyleft | Derived work must share the same terms | "GPL" | Do any dependencies use a copyleft license?
NDA | Agreement to keep information private | "don't tell anyone" | Explain each clause of this NDA in plain words.
Indemnity | Promise to cover another's losses | "who pays if sued?" | Point out the indemnity clause and who it favors.
Limitation of liability | Cap on what you can owe | "protect me" | Explain the limitation of liability in this contract.
