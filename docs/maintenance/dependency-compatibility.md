# Dependency compatibility

PRs #1868 and #1939 retain compatible dependency updates while deferring upgrades
that need application migrations. PR #1939 reproduced the Start request-context
export and route-typing failures, and Better Auth 1.7.22 again failed account
authority during real account creation. The coordinated sets below remain pinned.

The table is a historical record, not a live inventory: its versions are the ones
retained when #1868 (baseline) and later PRs (#1939, #2011) settled these sets, and
they are kept as evidence for the findings beside them. Versions can move without
this table being rewritten (Vite 8.2.1 in the #1868 baseline became 8.2.4 in #1939).
For what is installed today, read `package.json` and `pnpm-lock.yaml`; this document
deliberately keeps no second copy of the current versions.

`package.json` pins the selected versions exactly; `pnpm-lock.yaml` records the
resolved graph, including refreshed compatible transitive dependencies. Install with
`pnpm install --frozen-lockfile`; regenerating the lockfile from scratch is not a
compatibility proof.

| Set                        | Versions when retained                                                                                           | Regression evidence required before upgrading                                                                                                                                                                                                                                                                                                                                                                                            |
| -------------------------- | ---------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| TanStack routing and Start | React Start 1.168.60, React Router 1.170.41, Router Devtools 1.167.1, Router CLI 1.167.31                        | Typecheck, framework request-context tests, generated routes and production build. Start 1.169.5 removed the consumed `requestHandler` export. Router 1.170.41 types route errors as `unknown`.                                                                                                                                                                                                                                          |
| Authentication             | Better Auth 1.7.7                                                                                                | Real sign-up, sessions, passkeys, account authority and tenant isolation tests. 1.7.18 failed account creation and changed the upstream access dictionary from the documented 27 statements to 28. Preserve fail-closed authority; an auth migration needs its own security review. Since 1.7.3 the library no longer writes `account.issuer`; `src/server/auth/account-issuer.ts` does, and a new sign-in provider must be added there. |
| React and primitives       | React/React DOM 19.2.8, React types 19.2.18/19.2.4, Radix UI 1.6.7                                               | Dialog accessible names and descriptions, keyboard interaction and the full UI suite. The proposed set produced invalid expense-dialog description references.                                                                                                                                                                                                                                                                           |
| Worker build               | Vite 8.2.4, Cloudflare Vite plugin 1.53.0, Wrangler 4.124.0, Workers types 5.20260818.1, React Vite plugin 6.0.5 | Production and E2E builds. The grouped update failed to resolve `cloudflare:workers`; do not hide this by externalizing Worker bindings into client code.                                                                                                                                                                                                                                                                                |
| Development tools          | React Devtools 0.10.12, Devtools Vite 0.8.5                                                                      | Retain with the framework/build set until separately validated.                                                                                                                                                                                                                                                                                                                                                                          |

PR #1939 retains ten direct updates: Query and Query Devtools 5.107.1, Tailwind
and its Vite plugin 4.3.5, MapLibre 6.18.0, Lucide 1.72.0, Testing Library
user-event 14.6.10, Oxlint 1.93.0, Prettier 3.10.1 and React Email 6.11.12.
The resumed branch also preserves the current develop tooling: Vite 8.2.4,
Vitest/Coverage 5.1.0, Playwright 1.65.1 and the e2e-inc runners. The lockfile
conflict is resolved from the accepted develop graph, then pnpm applies the ten
updates above; unrelated transitive versions are retained. Virtual, Drizzle and
Zod keep their existing versions.
These pins do not change the dependency freeze, authorization boundaries, access
policy or acceptance gates. A future upgrade must pass the complete configured
gate and native required CI, followed by independent review and applicable QA.

## Validation runtime

Use Node 24.x, matching `.github/workflows/ci.yml`, for the complete validation
gate. Node 26.13.0 includes ICU 79.1 / CLDR 49.0 and reports Vietnamese cardinal
categories as `one` and `other`; Node 24.14.0 with ICU 78.2 / CLDR 48.0 reports
only `other`. The unchanged plural and catalogue-parity tests fail on both the
candidate and its develop base under Node 26, and pass on the candidate under
Node 24. This runtime difference is not evidence of a dependency regression.
Keep the assertions and catalogue requirements intact; a runtime upgrade needs
its own cross-runtime plural agreement verification (SPEC §8.5).

## Deploying Better Auth 1.7.7 over 1.7.1

OAuth state is stored under a new identifier, so a Google or Apple sign-in or link
that starts on one version and returns to the other fails with `state_mismatch`.
Retrying works. Avoid a long gradual split.

Before deploying, check production D1. The first query must return only
`credential|local:credential`, `google|https://accounts.google.com` and
`apple|https://appleid.apple.com`; the second must return no rows.

```sql
SELECT provider_id, issuer, COUNT(*) FROM account GROUP BY 1, 2;
SELECT provider_id, account_id, COUNT(*) FROM account GROUP BY 1, 2 HAVING COUNT(*) > 1;
```

Follow-up: 1.7.7 looks accounts up by `(provider_id, account_id)`, which has no
index. A unique index on that pair is compatible with 1.7.1.
