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

## End-of-turn status

Once a spec is written in GitHub and broken into tickets (the grill, spec and tickets skills), everything
after that is autonomous: implement, verify, push, open the pull request, fix CI and conflicts, merge into
`develop`, tick every checkbox as its item lands, and close each ticket when it is done. The developer
steps in only for the "Still the developer's call" list.

The app's suggested next step is not the source of truth; the status is. Any time you stop, whether
you are done, waiting, blocked or interrupted, end the final message with a short block that says
where the GitHub work stands, then the status line as the very last line:

```text
Work: #<ticket> (spec #<parent>) - <still in progress | merged and closed | blocked>
Stage: <where in implement / verify / PR / CI / merge / close it is>
Left: <what remains, or "nothing">

🟧 Status: <one word>. Next: <short next step>.
```

Examples of the last line:

- `🟧 Status: Finished. Next: Nothing in this task.`
- `🟧 Status: Working. Next: Auto-merge lands #2048, then close #2046.`
- `🟧 Status: Stopped. Next: Decide whether to promote develop to main.`
- `🟧 Status: Finished. Next: Continue in fresh session.`
- `🟧 Status: Interrupted. Next: Say continue to restore the process.`

When the status is `Finished` and the ticket was the last planned piece, the next step is never
empty: pick the next ready ticket (open, not `in-progress`, unblocked, highest `priority-*` label,
lowest `risk-*` on a tie, `docs/agents/triage-labels.md`) and give a ready prompt for it, one line a fresh session
can run as it stands, for example `Next: Run "implement #1930" in a fresh session.` When the spec has
nothing planned left, say so: `🟧 Status: Finished. Next: Nothing planned. Spec #<n> is complete.`
Under the same conditions, start the next ticket yourself when this session has room for it, and
use the prompt only when a fresh session fits better.

The line is one word of status and a short next step, with nothing after it. The next step names work
you will do yourself unless the status is Stopped on a developer's-call decision. When no GitHub
ticket is involved, drop the `Work` block and keep the line.

## Waiting for a merge: run a watcher

Never end a turn on "waiting for the PR to merge" with only a promise to act later. A turn that
stops while a PR is open leaves nothing to wake you, so the work after the merge (closing the ticket,
ticking its last boxes, starting the next ticket) would wait for the developer to say so. Instead,
before you stop:

1. Bind the PR (`mcp__ccd_pr__bind_pr`) so Auto-fix wakes you on red CI, conflicts and review comments.
2. Start a background watcher for the merge itself, for example a `Bash` call with
   `run_in_background: true` that waits with
   `gh event listen --resource <PR url> --event com.github.pull_request.state.changed.v1 --timeout 30m`
   (or an `until` loop on `gh pr view <n> --json state --jq .state` that exits on `MERGED` or
   `CLOSED`), then prints the state. Its completion wakes you.
3. State in the status block what the watcher is waiting for and what you will do when it fires:
   `Left: close #<n> once #<pr> merges (watcher running)`.

When the watcher fires, do the follow-up at once: confirm the PR state, tick the remaining boxes,
comment and close the ticket, and carry on with the next ticket as the status rules above say. If
the PR closed without merging, find out why and fix it. A watcher that times out gets restarted
unless the PR has merged.

## When something blocks the task

An acceptance item that a separate defect, flake or missing piece prevents is not a reason to stop.
Take the blocking task on in the same run: give it its own issue (file one if it has none) and its
own pull request into `develop`, finish it, then resume the original and tick its items. Ask only
for the calls reserved to the developer above.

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
