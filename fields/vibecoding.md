# Vibecoding and working with Claude

## Describing what you want

Term | What it means | What you might say without it | Say this to Claude
---|---|---|---
MVP | Smallest version that proves the idea works | "just a basic version first" | Build an MVP with only sign-up, create a note and list notes. Leave everything else out.
Scope | What is and isn't included in the work | "don't go overboard" | Scope: the checkout page only. Do not touch the cart or account pages.
Non-goals | Things you explicitly don't want built | "I don't need all that" | Non-goals: no login, no payments, no admin panel.
Acceptance criteria | Checkable conditions that mean it's done | "make sure it works" | Acceptance criteria: an empty form shows an error, a valid form saves, and refreshing keeps the data.
User story | A need written as who, what and why | "people should be able to..." | User story: as a shopper I want to save items so I can buy them later.
PRD | Product requirements document that says what to build and why | "a doc explaining the app" | Interview me with questions, then write a one-page PRD before any code.
Spec | Exact description of behavior | "write down how it should work" | Write a spec for the booking flow, covering inputs, outputs and error cases.
Edge case | Unusual input or situation that breaks things | "weird situations" | List the edge cases for this form, then handle each one.
Happy path | The flow when nothing goes wrong | "the normal way" | Build the happy path first, then add error handling.
Constraint | A limit the solution must respect | "it has to be..." | Constraints: free hosting, no paid APIs, works on a 5-year-old phone.
Trade-off | What you give up to gain something | "which one is better?" | Compare these two options, state the trade-offs and recommend one.

## Prompting

Term | What it means | What you might say without it | Say this to Claude
---|---|---|---
Prompt | The instruction you give the model | "what I type" | Rewrite my prompt so it states the goal, constraints and output format.
System prompt | Standing instructions that apply to the whole conversation | "tell it how to always behave" | Write a system prompt for a support bot that only answers from our help docs.
Context | Everything the model can see while answering | "it doesn't know my project" | Before answering, read README.md and src/ for context.
Context window | The most text the model can consider at once | "it forgot what I said; everything it can keep in mind" | Summarize our decisions into NOTES.md so they survive the context window filling up.
Few-shot examples | Sample inputs and outputs that show the pattern | "do it like this one" | Here are three few-shot examples of the tone I want. Match them.
Output format | The exact shape you want back | "give it to me neatly" | Output format: a table with columns name, price and link. No other text.
Grounding | Tying answers to real sources | "don't make stuff up" | Ground every claim in the attached file and quote the line you used.
Hallucination | Confident output that is false | "the AI makes things up" | If you are not sure an API exists, check the docs instead of guessing.
Prompt chaining | Splitting a task into steps that feed each other | "do it bit by bit" | Chain this: outline first, then draft, then edit against the outline.

## Working in a codebase

Term | What it means | What you might say without it | Say this to Claude
---|---|---|---
Plan mode | Claude proposes a plan before changing files | "don't start coding yet" | Use plan mode. Show me the files you'd change and wait for my approval.
CLAUDE.md | Project file of instructions Claude reads each session | "I keep repeating myself" | Create a CLAUDE.md with our commands, conventions and things to avoid.
Skill | Reusable folder of instructions Claude loads when relevant | "remember how to do this task" | Turn this release process into a skill.
Subagent | A separate Claude run handling one side task | "do these at the same time" | Use a subagent to search the codebase and report only the conclusion.
MCP server | Standard way to connect Claude to outside tools and data | "connect Claude to my other apps" | Connect my database through an MCP server with read-only access.
Hook | A command that runs automatically at a set moment | "always do X after Y" | Add a hook that runs the formatter after every file edit.
Scaffold | Generate the starting structure of a project | "set up the folders" | Scaffold a Next.js project with TypeScript and Tailwind.
Boilerplate | Standard code every project of a kind needs | "the usual setup stuff" | Generate the boilerplate, but keep it minimal.
Refactor | Restructure code without changing behavior | "clean up the code" | Refactor this file into smaller functions. Behavior must not change.
Codebase conventions | The patterns a project already follows | "make it match the rest" | Follow the existing conventions. Look at UserCard.tsx as the reference.
Diff | The exact lines added and removed | "what did you change?" | Keep the diff minimal and explain each change.
Root cause | The underlying reason for a bug | "stop patching it" | Find the root cause before editing. Do not just hide the error.
Regression | Something that used to work and now doesn't | "you broke the other thing" | This is a regression from the last change. Find what caused it.
Technical debt | Shortcuts that slow you down later | "the code got messy" | List the technical debt in this repo, ranked by how much it hurts.
Hardcoded | A value written directly into code | "it only works for my data" | Remove hardcoded values and move them to a config file.
Placeholder | Fake content standing in for the real thing | "why is it fake?" | No placeholders or stubs. If something can't be implemented, tell me.
Idiomatic | Written the way experts in that language write it | "make it look professional" | Rewrite this as idiomatic Python.
