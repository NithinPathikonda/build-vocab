# Automation and integrations

## Workflows

Term | What it means | What you might say without it | Say this to Claude
---|---|---|---
Workflow automation | Steps that run without you | "do it for me" | Automate this workflow and tell me where a human should check.
Trigger | Event that starts it | "when I get an email" | Trigger: a new row in the sheet.
Action | What happens next | "then send it" | Action: create an invoice draft, don't send it.
Conditional logic | Different paths by rule | "if this then that" | Add conditional logic: over $500 needs approval.
Approval step | Pause for a person | "check with me" | Add an approval step before publishing.
Batch processing | Handling many at once | "do all 500 files" | Batch process these and continue past failures.
Dry run | Showing what would happen | "don't really do it; preview changes without running them" | Do a dry run first and list the changes.
Script | Small program for one job | "a quick thing that..." | Write a script that renames photos by date.
CLI | Tool used by typing commands | "run in terminal" | Make this a CLI with --help.
Regex | Pattern for finding text | "find all emails" | Write a regex for these examples and test it.
Parsing | Pulling structure from text | "get the data out" | Parse this log into columns.
Browser automation | Code controlling a browser | "click for me" | Automate this with Playwright on my own account.
No-code / low-code | Building with little code | "without programming" | Can this be done with a no-code tool?
Bot | Program that acts in an app | "Discord thing" | Build a Discord bot with a /remind command.
Browser extension | Add-on for a browser | "button in Chrome" | Build a browser extension with minimal permissions.

## Data exchange

Term | What it means | What you might say without it | Say this to Claude
---|---|---|---
JSON | Common format for structured data | "curly brackets file" | Return JSON that matches this example.
CSV | Plain table as text | "Excel file" | Import this CSV and validate each row.
YAML | Readable configuration format | "config file" | Convert this to YAML.
Markdown | Simple text formatting | "stars and hashtags" | Write it in Markdown with headings.
Data mapping | Matching fields between systems | "name goes to full name" | Make a data mapping table for the two systems.
Two-way sync | Both systems stay the same | "update both" | Design two-way sync with a conflict rule.
Import / export | Moving data in or out | "get my data" | Add export to CSV and JSON.
Integration | Two systems connected | "works with Slack" | Build a Slack integration for new orders.
OCR | Reading text from images | "text from a photo" | OCR these receipts and flag low confidence.
Fallback | What happens if it fails | "plan B" | Add a fallback when the API is down.
Error notification | Being told a run failed | "I didn't know it stopped" | Notify me with the failed step and input.
Log | Record of each run | "did it run?" | Keep a log of each run and its result.
