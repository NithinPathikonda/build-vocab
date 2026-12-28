# Testing and debugging

## Testing

Term | What it means | What you might say without it | Say this to Claude
---|---|---|---
Unit test | Tests one small piece | "check this function" | Write unit tests for the price calculator, including zero and negative values.
Integration test | Tests parts working together | "does it save properly?" | Write an integration test for the sign-up API and database.
End-to-end test | Tests the whole app like a user | "click through it" | Write an end-to-end test of checkout in Playwright.
Regression test | Stops an old bug returning | "don't let it happen again" | Add a regression test that fails before the fix.
Smoke test | Quick check that basics work | "does it even open?" | Run a smoke test after deploying.
Load test | Behavior under heavy traffic | "what if 10,000 come?" | Write a load test ramping to 500 users.
Test coverage | Share of code the tests run | "is it all tested?" | Raise coverage on the payment module, not everywhere.
TDD | Writing the test first | "test first" | Use TDD: failing test, then code, then refactor.
Mock | Fake stand-in for a dependency | "don't call the real one" | Mock the email service in tests.
Fixture | Prepared data for tests | "sample data" | Create fixtures for three kinds of user.
Assertion | The check a test makes | "it should equal 5" | Make the assertions specific, not just "no error".
Flaky test | Passes and fails at random | "works sometimes" | Find why this test is flaky. Do not just retry it.
Snapshot test | Compares output with a saved copy | "did it change?" | Add a snapshot test for the invoice HTML.
Visual regression | Detects changes in appearance | "layout changed" | Add visual regression checks for the main pages.
A/B test | Comparing two versions on users | "which one is better?" | Design an A/B test with one metric and a sample size.
UAT | User acceptance testing by real users | "client checks it" | Write a UAT checklist for the client.
QA | Quality assurance overall | "test everything" | Act as QA: try to break this and report steps.

## Debugging

Term | What it means | What you might say without it | Say this to Claude
---|---|---|---
Reproduction steps | Exact steps to see the bug | "it doesn't work" | Steps: open cart, set quantity to 0, press Save. Expected: item removed. Actual: crash.
Expected vs actual | What should happen and what did | "it's wrong" | Expected 20 results, actual 0. Find out why.
Minimal reproducible example | Smallest code showing the bug | "here's all my code" | Reduce this to a minimal reproducible example.
Stack trace | Trail of calls leading to an error | "long red text" | Here is the full stack trace. Find the first line in our code that matters.
Breakpoint | Pause running code to look inside | "stop here" | Where should I put a breakpoint to see this value?
Null / undefined error | Using a value that isn't there | "cannot read property of undefined" | Find why this is undefined. Do not just add a null check.
Off-by-one error | Count wrong by one | "misses the last one" | Check this loop for an off-by-one error.
Memory leak | Memory use that keeps growing | "slower over time" | Find the memory leak. Check listeners and timers.
Infinite loop | Never stops running | "browser froze" | Find what triggers this infinite render loop.
Bottleneck | The slowest limiting part | "why so slow?" | Profile this and fix the biggest bottleneck only.
Profiling | Measuring where time goes | "speed it up" | Profile before optimizing and show numbers.
Git bisect | Search history for the breaking commit | "it worked last week" | Use git bisect to find the commit that broke it.
Linter | Flags likely mistakes | "code warnings" | Set up a linter and fix real errors first.
Type checking | Catches mismatched data types | "string plus number" | Turn on strict type checking and fix the errors.
Heisenbug | Bug that vanishes when observed | "it stops when I look" | This may be a heisenbug. Add logging that doesn't affect timing.
