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

Still the developer's call: merging pull requests, promoting `develop` to `main`, anything that
deletes data or writes to production, a new dependency (SPEC §3), and a product decision the spec
does not answer. For that last one, finish everything that does not depend on it, then ask once.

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
