# Implementing a spec issue

Applies whenever the developer asks for a spec issue, or one of its tickets, to be implemented.

## Standing permission

That one request authorizes the whole job, through to an open pull request into `develop`. Start
the subagents and sessions it needs directly, as already asked for: no proposal card, no "shall I
start the next one?". This includes the next ticket once its blockers are done, review passes, fix
passes, and follow-ups inside the spec's scope. It also covers branching, committing, pushing,
opening the pull request, and the issue updates below.

Where a session tool distinguishes who asked, the developer asked (`initiation: "user_asked"`).
Two writers never work on the same files at once.

Still the developer's call: promoting `develop` to `main`, anything that
deletes data or writes to production, a new dependency (SPEC §3), and a product decision the spec
does not answer. For that last one, finish everything that does not depend on it, then ask once.

## Merging

Merging into `develop` is automatic: it is part of the job, not a request to the developer. Once a
pull request is open, own it until it is merged: turn on auto-merge (`mcp__ccd_pr__set_auto_merge`)
or merge it yourself as soon as the required checks are green, fix red CI and review comments,
merge `develop` in (never rebase or force-push) to resolve conflicts, then close the issue and
tick what is left. A developer who tells you to merge has been asked a question they should never
have been asked: do it, and do not wait for the instruction next time. Never merge into `main`.

## No confirmation questions

The developer accepts the recommendation every time, so asking only costs a turn. Do not ask, offer
a button for, or wait on any of these; decide and do them:

- the next step of the job: QA, a manual pass in the browser, an extra test, a review fix, the
  follow-up the work itself turned up;
- opening a ticket for work the pull request deliberately leaves out (labels per
  `triage-labels.md`), and linking it from the issue and the pull request;
- ticking checkboxes, commenting on the issue, merging the pull request into `develop` and closing
  the issue once every box is ticked or the leftovers are tracked by a linked ticket;
- changing the state of the disposable local environment (bootstrap, local D1 and KV, `.dev.vars`,
  the dev server) to see the change working, including an irreversible bit there, then say so in
  the report;
- choosing between equal approaches: pick the one you would recommend.

Report what was done in the closing message. If the work is blocked by something only the developer
can supply, say so once and carry on with whatever is not blocked. The "Still the developer's call"
list above is the only place to stop and ask; the developer states those decisions in their own
words, so do not prompt for them either, and act when they have.

## Keeping the issue current

- Tick a checkbox (`- [ ]` to `- [x]`) as soon as that item is implemented, verified and pushed.
  Do it item by item, not in one pass at the end.
- A subagent or session reports which items it met; whoever dispatched it checks the claim and
  ticks. A session working alone on the ticket ticks its own.
- An item that cannot be met as written stays unticked, with a comment saying why.
- Close the issue once every box is ticked and its pull request is merged into `develop`. Close a
  parent spec issue when its last ticket closes.
- Before starting a ticket, bring its blockers and siblings up to date: tick and close any that are
  merged but were left behind.

Edit the body through REST (see `issue-tracker.md`). Read it immediately before writing so a
parallel session's ticks survive, and change nothing but the boxes:

```bash
gh api repos/design4pro/planned.travel/issues/<n> --jq .body > body.md
gh api -X PATCH repos/design4pro/planned.travel/issues/<n> -F body=@body.md
```
