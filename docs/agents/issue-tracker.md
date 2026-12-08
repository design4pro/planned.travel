# Issue tracker

Issues live in **GitHub Issues** on `design4pro/planned.travel`. Use the `gh` CLI.

```bash
gh issue list --state open --json number,title,labels
gh issue view <n> --json state,labels,body --comments
gh issue create --title "..." --body "..."
gh pr list --state open --json number,title,labels,isDraft
```

Notes:

- `gh` on this host is below 2.82.1: `gh issue edit` / `gh pr edit` abort with a `Projects (classic)` error. Change labels, title, body and assignees through the REST API, e.g. `gh api -X POST repos/design4pro/planned.travel/issues/<n>/labels -f 'labels[]=bug'`.
- Pull requests are not a request surface for triage (flag off).
- A merged PR into `develop` does not auto-close its issue; close it with `gh issue close <n>`.
- Spec issues and their tickets: when to tick checkboxes and close is in `spec-implementation.md`.
