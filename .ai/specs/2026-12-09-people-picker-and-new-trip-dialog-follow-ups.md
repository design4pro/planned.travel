# The people picker and the new-trip dialog: the follow-ups from the review of #1532

| Field              | Value |
| ------------------ | ----- |
| **Status**         | ready |
| **Issue**          | #1535 |
| **Spec PR**        | #2065 |
| **Implementation** | none  |

## 📝 TLDR

The review of #1532 (initial members in the new-trip dialog, #1227) left a list of non-blocking findings in #1535 and one
author comment on it. This is the design-only specification that settles every one of them before anything is built. It changes
no application behaviour. It splits the work into **six independently useful slices**, each naming its test seam, its
dependencies and its own risk, and it decides the questions the issue left open: what the picker does when nothing matches, how
a tag is removed, what the keyboard does on a phone, how the dialog reserves its height, what the buttons and the toast say after
a people failure, how long a person may wait for the add loop and what they see while it runs, and which module owns the
editor/viewer choice and the "may invite" rule.

| Slice | What it ships                                                                                     | Risk   | Depends on |
| ----- | ------------------------------------------------------------------------------------------------- | ------ | ---------- |
| A     | A picker that announces and keeps its relationships: listbox, no-results line, diacritic lookup   | low    | none       |
| B     | Removable tags that survive long names, with a spoken removal                                     | low    | none       |
| C     | The picker's opening on a phone, decided by evidence                                              | low    | none       |
| D     | The new-trip dialog tells the truth: stable height, named destination, visible progress, avatars  | medium | A (avatar) |
| E     | One owner for the starting roles and the "may invite" rule                                        | low    | none       |
| F     | Unambiguous cover-only retry wording in four locales, and an e2e that skips instead of timing out | low    | none       |

The active-option contrast finding is **not** a slice here: issue #954 owns it, and its body already lists the Combobox option
row. This spec links to #954 and assigns no duplicate work (see "Owned elsewhere").

Every finding in #1535's body and its author comment is accounted for in the table under "Where every finding went".

## 📝 Problem Statement

### What the code does today (confirmed by reading the source at HEAD)

These are facts about the repository, not about a phone or a screen reader. They are the baseline the slices change.

- **Lookup lower-cases only.** `defaultFilter` in `src/components/ui/combobox.tsx` is `label.toLowerCase().includes(needle)` plus
  the same for `description`. `lukasz` does not find `Łukasz`. A plain accent-stripping step would **still** miss it: `Ł` has no
  canonical decomposition, so Unicode normalisation leaves it as it is (the same holds for `ø`, `đ`, `ħ`, `ı`, `ß`, `æ`, `œ`,
  `þ`). The fold therefore needs a small explicit table next to the normalisation (Decision A3).
- **The empty result unmounts the listbox.** `Listbox` returns a bare `<p>` when `options.length === 0` and returns the
  `role="listbox"` element only otherwise. `SearchInput` always carries `aria-controls={listId}`, so with no match the reference
  dangles. The `<p>` is not in a live region, so the line is not announced. The loading branch has the same shape: a spinner row
  and no listbox.
- **Tags are text, not controls.** `MultiCombobox` renders the picks as `<span>` pills **inside the trigger `<button>`**, with no
  remove control, although its doc comment calls them "removable tags". The only removal is Backspace in an empty search box,
  which drops the last pick with no announcement. A button cannot contain a button, so a remove control cannot be added in place.
  A pill has `inline-flex … rounded-full` and no `min-w-0`, `truncate` or break rule: a long unbroken name widens the pill past the
  trigger.
- **The panel focuses the search box on open.** `onOpenAutoFocus` calls `event.preventDefault()` then `searchRef.current?.focus()`
  in both `Combobox` and `MultiCombobox`. On a touch device, focusing a text input raises the on-screen keyboard.
- **The People skeleton is a different height from what replaces it.** `TripPeopleField` renders three `h-9` skeleton rows with
  `gap-2` (about 124px) while loading. It resolves to the picker (label, a `min-h-10` trigger, a hint: far shorter), or to one or
  two caption lines (shorter still), or to a failure line plus a button.
- **After a people failure the label and the toast disagree.** `NewTripDialog.finish(tripId, toPeople)` navigates to
  `/trips/$tripId/people` when anybody was not added, but `toast.success` always uses `shell.newTrip.created` /
  `shell.newTrip.createdBody` ("Start dropping places on the map."), and the primary button is `shell.newTrip.peopleContinue`,
  which in `en` is just "Continue".
- **The add loop is silent.** `addPeople` in `trip-people-add.ts` awaits one `addTripMemberFn` call per person in order (a request,
  a notification and a stats job each), and the button shows the same `creating` label for the whole sequence. There is no
  per-call time bound.
- **Picker options carry a name only.** `Picker` builds `{ value, label }` and no `icon`, although `RosterPerson` already carries
  `image: string | null`, and the chosen list under the picker already draws an `Avatar` per person.
- **The editor/viewer list and the invite rule exist three times.** The starting roles (`STARTING_ROLES`, `ROLE_COPY` in
  `trip-people-field.tsx`) repeat the role list and copy keys of the People screen (`ROLES`, with the same copy keys, in
  `people-screen.tsx`). The rule "a plain member cannot invite" is written `shell.role !== 'member'` in `new-trip-dialog.tsx` and
  again, with another meaning, in `collab.tsx` (`canModerate`), and as `role === 'owner' || role === 'admin'` in
  `-server/settings.ts` (`canAdminister`). The first and the last are the same fact.
- **The server accepts `role: 'owner'`.** `addTripMemberFn` is not restricted to editor and viewer. The dialog's "never owner" is
  an interface rule. It is not an escalation (the caller must already own the trip) and this spec does not change it.
- **The journey assumes two colleagues.** `01-S8c` in `e2e/browser/trips-core.e2e.ts` waits for `options.nth(1)` to be visible. A
  workspace with fewer than two colleagues never shows it, so the test times out instead of skipping.
- **Four translations of the cover retry label are ambiguous.** `shell.newTrip.coverRetryOnly` is shown beside a list of people
  who were not added, to say that the button retries **only** the cover. `en` says "Try the cover again". `pl` says "Spróbuj
  ponownie z okładką", `cs` "Zkusit znovu s titulním obrázkem", `ru` "Повторить с обложкой", `uk` "Повторити з обкладинкою": each
  reads as "try again, this time with the cover", i.e. as retrying everything.

### What this spec cannot establish

Three claims in the issue are about a phone or a rendered screen, and reading source does not verify them. They are written as
hypotheses with a measurement that settles them, and each slice that depends on one says so.

| Claim                                                             | Status                        | What settles it                                         |
| ----------------------------------------------------------------- | ----------------------------- | ------------------------------------------------------- |
| The keyboard rises on open and covers the options of a short list | **unverified**                | Slice C's evidence step on two real phones              |
| The dialog shifts after the people list resolves                  | source-consistent, unmeasured | Slice D's layout-shift assertion in the browser journey |
| The active-option tint is about 1.10:1 (light) and 1.18:1 (dark)  | measured by #954's own table  | Not this spec's: owned by #954                          |

## 📝 Proposed Solution

### Owned elsewhere

**Active-option contrast.** Issue #954 lists "The Combobox option row (`active && 'bg-hover text-ink'` in `combobox.tsx`)" among
the rows it fixes, with a 3:1 outline that survives forced colours and a unit test on the highlighted row. This spec assigns
nothing on that row. Every slice below that touches `Listbox` is written to leave the `className` of the option row alone, so the
two pieces of work do not conflict; whichever lands second rebases onto the other with no overlap.

### Slice A: a picker whose relationships hold and whose lookup is forgiving

**A1. The listbox stays mounted.** `Listbox` always renders the `role="listbox"` element with the `id` the input points at,
including when no option matches and while loading. An empty listbox carries no children. `aria-activedescendant` is already left
off when there are no options and stays so. While loading the listbox carries `aria-busy="true"`.

**A2. The empty and loading lines are spoken.** One `role="status"` (`aria-live="polite"`, `aria-atomic`) element, rendered as a
sibling after the listbox and mounted whenever the panel is, holds the line: the empty message, the "Searching" line, or nothing.
Because the region exists before its text changes, the change is announced. The visible line stays where it is today (centred,
`text-caption text-ink-3`); the status element is that line, not a second copy. It is not repeated for a list that has options.

**A3. The lookup folds diacritics.** `defaultFilter` compares folded strings. The fold, in order, on both the needle and the
haystack:

1. `toLowerCase()` (not `toLocaleLowerCase`, so the result does not depend on the viewer's locale; Turkish `İ` becomes `i` plus
   a combining dot).
2. `normalize('NFD')`, then remove every combining mark (`/\p{M}/gu`), which also removes that dot.
3. A mapping for letters that do not decompose: `ł`→`l`, `ø`→`o`, `đ`→`d`, `ħ`→`h`, `ı`→`i`, `ß`→`ss`, `æ`→`ae`, `œ`→`oe`,
   `þ`→`th`.

The fold is one exported pure function in the UI kit (so a caller with its own `filter` can reuse it) and applies to `label` and
`description`. Callers that pass `filter` or `manualFiltering` are untouched. The change only **widens** what matches; the
slice's pull request lists every `Combobox`/`MultiCombobox` caller that relies on the default filter and confirms none depends on
a non-match.

**Acceptance seam:** the `ui` test project, through `Combobox` and `MultiCombobox` as a person uses them
(`src/components/ui/__tests__/combobox.test.tsx` already exists). The assertions: `aria-controls` resolves to an element in the
document when nothing matches and while loading; a status region contains the empty message after a search with no match and the
text changes are announced from an element that was already mounted; `lukasz`, `LUKASZ`, `łukasz` and `Łukasz` each find
`Łukasz`; `jose` finds `José`; `strasse` finds `Straße`; `i` finds `İlker`; an unrelated query still finds nothing.
**Dependencies:** none. **Risk:** low (a shared component, no data, no authorisation; the blast radius is every picker that uses
the default filter, which only matches more).

### Slice B: tags that can be removed, and that fit

**B1. The structure.** A button cannot contain a button, so the tags leave the trigger. `MultiCombobox` renders one bordered
wrapper (the visible "field") that holds, as siblings, the tag list and the trigger button. The tag list is a `<ul>` with one
`<li>` per pick, each with the pick's label and a remove `<button type="button">` with the accessible name "Remove {label}". The
trigger button keeps the field's `aria-label`, the placeholder when nothing is chosen, the count when the visible tags are
collapsed (`maxVisibleTags`) and the chevron, and opens the panel as it does today. The wrapper takes the `data-[state=open]`
and `aria-invalid` styling the trigger has today, so the field looks the same.

**B2. Removal is observable by keyboard and assistive technology.**

- Each tag's remove button is reachable by Tab, in reading order before the trigger.
- Removing a pick (the button, or Backspace in an empty search box, which stays) updates a polite status line, "{label}
  removed", from a region that is mounted for the life of the component. Backspace no longer drops a pick silently.
- After a remove button is activated, focus moves to the next remove button, or to the previous one when it was the last, or to
  the trigger when none remain, so keyboard focus never falls to the document body.

**B3. Long names.** A tag is `min-w-0 max-w-full`; its label is `truncate` with the full label in `title`; a name with no break
opportunity never widens the field. The remove button keeps a hit area of at least 24×24 CSS px (WCAG 2.2 2.5.8). The chosen
list the new-trip dialog already shows under the picker (`min-w-0 flex-1 basis-32 truncate`) is the model for the truncation.

**Copy.** Two new UI-kit keys ("Remove {label}", "{label} removed") land in every locale of the UI-kit catalogue in the same
change, with the repository's parity check passing.

**Acceptance seam:** the `ui` test project through `MultiCombobox`: the remove button's name, activation removes exactly that
pick and calls `onChange` with the rest, focus lands on the next control, the status line carries the removal text, Backspace in
an empty search box removes the last pick and announces it, a 200-character unbroken label leaves the field's `scrollWidth` equal
to its `clientWidth` (the `ui` project uses jsdom, which has no layout: assert the truncation classes on the tag and verify the
width in the browser step of slice D's journey).
**Dependencies:** none. **Risk:** low (presentational; the controlled `value`/`onChange` contract is unchanged).

### Slice C: how the picker opens on a phone, decided by evidence

The issue's claim is that opening the picker raises the on-screen keyboard "for a handful of names". That is unverified, and
the right fix depends on what a real phone does, so this slice starts with a measurement and ends with a fixed rule, rather than
shipping a guess.

**C1. The evidence step (precondition, recorded in the pull request).** On one iOS Safari and one Android Chrome device, with the
real new-trip dialog and a workspace of 3 and of 12 colleagues, record: whether the keyboard rises on open; whether it covers
the options or pushes the dialog; and whether, with `inputMode="none"` set on open, focus stays in the search box without a
keyboard and a tap on the box brings the keyboard up. The result is a short table in the pull request, and a note in the
`Combobox` source if the rule is adopted.

**C2. The rule if the claim is confirmed.** The decision is fixed now so the implementer only has to confirm it:

- On a coarse-pointer, no-hover device (`(hover: none) and (pointer: coarse)`) and a list of **8 options or fewer**, the search
  box still receives focus on open (assistive technology and a hardware keyboard keep working: nothing moves out of the DOM
  focus model) but carries `inputMode="none"` until the first `pointerdown` on the search box, which restores `inputMode="text"`.
  A person who wants to search taps the box and the keyboard rises; a person who wants one of three names taps it.
- Above 8 options, or on a fine pointer, nothing changes: the box is focused and the keyboard is the right thing to show.
- The threshold is one named constant in the combobox module, not a prop, until a second caller needs another value.
- A screen reader's virtual cursor and arrow keys keep operating the list, because focus never leaves the input.

**C3. If the claim is not confirmed** (the keyboard does not rise, or `inputMode="none"` misbehaves: the box loses focus, the
keyboard cannot be summoned, or a screen reader stops announcing), the slice ships **only** the evidence note and closes with no
behaviour change. A picker that is correct on desktop and unremarkable on a phone is not worth a platform special case.

**Acceptance seam:** the evidence table, plus a `ui` test through `Combobox` that mocks `matchMedia`: with the coarse query true
and 8 options the input has `inputMode="none"` on open and `inputMode="text"` after a `pointerdown`; with 9 options or a fine
pointer it never has `inputMode="none"`; `document.activeElement` is the search box in every case.
**Dependencies:** none; independent of A and B. **Risk:** low (an attribute on an input, behind a media query).

### Slice D: a new-trip dialog that tells the truth

All four changes are inside `new-trip-dialog.tsx`, `trip-people-field.tsx` and `trip-people-add.ts`.

**D1. A stable height.** The People field reserves the height of its resolved picker (label, trigger, hint) from the first frame
and the loading state fills it: **one** trigger-shaped `Skeleton` (`h-10`) between the label and a hint-height line replaces the
three `h-9` rows. The roster's "nobody else" state and the picker both fit inside the reserved height. The failure state
(a line and a retry button) may exceed it: it is an error path, it follows a failed read rather than a successful one, and the
retry returns to the reserved height. This one exception to SPEC §2's "zero layout shift" is stated in the pull request.

**D2. A named destination.** Whenever the dialog will navigate to the People screen (anybody was not added), the primary button
and the toast say so.

| Where                         | Today (`en`)                                       | After                                                                                                  |
| ----------------------------- | -------------------------------------------------- | ------------------------------------------------------------------------------------------------------ |
| Primary button, people failed | "Continue"                                         | "Open People" (a new key, `shell.newTrip.peopleOpen`)                                                  |
| Toast, going to People        | "Trip created / Start dropping places on the map." | "Trip created / Check who was added on the People screen." (new key `shell.newTrip.createdBodyPeople`) |
| Toast, going to the plan      | unchanged                                          | unchanged                                                                                              |
| Primary button, cover only    | `shell.newTrip.coverContinue`                      | unchanged (its destination is the plan)                                                                |

The destination chosen is the one `finish(tripId, toPeople)` already navigates to; this changes what is said, not where the
person goes. Both keys land in all 23 locales.

**D3. Visible, bounded progress.** `addPeople` takes an optional `onProgress(done, total)` that it calls before the first call
(0 of n) and after every call. While the loop runs the primary button reads "Adding people · 2 of 5" (new key
`shell.newTrip.peopleAdding`, with `{done}` and `{total}`), and a single polite status line announces the **start** ("Adding {total}
people") and the **end** only, not every step, so a screen reader is not interrupted five times. For a single person the label is
"Adding people" with no count. The wait is bounded **per call**: each `addTripMemberFn` call that has not answered in **20
seconds** is recorded as `unconfirmed` (the same outcome a thrown call gets today, for the same reason: the write may have
landed) and the loop moves on. Cancelling the loop is not offered: the trip exists, and a half-stopped loop would leave the
person unable to tell who is on it. The loop stays sequential; the alternative of a batch endpoint is a server change and is out
of scope here (see "Alternatives considered").

**D4. Partial failure and retry semantics, decided.** Nothing about what happens after a failure changes, and this is written down
so it is not re-opened per slice:

- The trip is created exactly once; a people failure never re-submits the form (the existing invariant in `TripNotice`).
- A person not added is listed with a reason, exactly as `NotAdded` does today (`not-in-workspace`, `already-on-trip`,
  `unconfirmed`). The dialog offers **no** in-dialog retry of the people: the People screen is where membership is managed and it
  shows the truth (including whether an `unconfirmed` write landed).
- A cover failure keeps its in-dialog retry. With people also listed, the retry label is the cover-only wording of slice F.

**D5. Identity in the picker.** Each option carries the person's avatar: `ComboboxOption.icon` is a 16px slot with
`[&_svg]:size-4`, too small for a readable avatar, so the option gets a leading-media slot that does not clamp its size (the
`Avatar` `sm` size used in the chosen list), rendered `aria-hidden` because the label already names the person. `Picker` passes
`image` and `name` through. **Limit, stated honestly:** the avatar tells two same-named colleagues apart only when their photos
differ; two people with the same display name and no photo get the same initials and stay ambiguous. A second identifier
(an email, a role) is a privacy and product decision that this spec does not make: `RosterPerson` deliberately carries no
email. Slice D ships the avatar and records the limit in the PR; the follow-up question is not blocking.

**Acceptance seam:** the `ui` test project through `NewTripDialog` (`new-trip-dialog.test.tsx`, which already exists): the
button label and the toast description for the people-failed path; the count text while `addPeople` is pending (a controllable
promise); the per-call time bound with fake timers; the avatar is present in the option row for a roster person with an `image`
and has the initials for one without; the loading placeholder is one block. The reserved height and the absence of a shift are
claims about rendered layout, which jsdom cannot make: **the claim is proved in `e2e/browser/trips-core.e2e.ts`** by measuring the
dialog's bounding box before and after the roster resolves (the throttled roster read makes the loading window observable) and
asserting the top edge did not move. **Dependencies:** slice A for the avatar-bearing option row only if D5 is built before A's
listbox change; they touch different lines of `Listbox`, so the two may land in either order and rebase cleanly. **Risk:** medium
(the dialog is the only write on the trips index; the loop's timing changes how a slow server is reported).

### Slice E: one owner for the starting roles and the invite rule

**E1. The roles.** The editor/viewer choice and its copy keys move to one module that both `people-screen.tsx` and
`trip-people-field.tsx` import. `people-screen.tsx` needs all three roles (`owner` is a role it can display and, for an owner,
change); the dialog needs the two it may **start** a person with. So the module exports the full ordered list and a
`STARTING_ROLES` derived from it by excluding `owner`, with the single `ROLE_COPY` map. It imports no server code and nothing
that reaches `cloudflare:workers`, so both the `ui` test project and the server can import it.

**E2. The invite rule.** One predicate (for example `canInviteToWorkspace(role)`) returns true for `owner` and `admin` and false
for `member`. `new-trip-dialog.tsx` calls it instead of `shell.role !== 'member'`; `-server/settings.ts` derives `canAdminister`
from it. **The rule is unchanged**; the slice proves that by a table test over every workspace role. `collab.tsx`'s
`canModerate` is a different concept that happens to be spelled the same way; it is **not** folded into this predicate and keeps
its own name.

**E3. A fourth role fails loudly.** The predicate is an exhaustive `switch` over the workspace role type with a
`never`-typed default, so adding a role is a compile error here rather than a silent change of who may invite.

**E4. The server stays as it is.** `addTripMemberFn` accepting `role: 'owner'` is documented in the module's comment as an
interface rule's counterpart, "the dialog never offers owner; the server's authority is that the caller owns the trip". No
Zod change, no authorisation change.

**Acceptance seam:** the `ui` and `server` test projects through the module's exports: a table test of the predicate for `owner`,
`admin`, `member`; a test that the starting roles are exactly `['editor', 'viewer']` and the People screen's list is
`['owner', 'editor', 'viewer']` in that order; the existing `new-trip-dialog` and `people-screen` tests pass unchanged.
**Dependencies:** none. **Risk:** low (no behaviour change by construction, and the table test pins it).

### Slice F: unambiguous cover-only copy, and a journey that skips honestly

**F1. The four labels.** `shell.newTrip.coverRetryOnly` becomes, in the four locales where it reads as "retry everything":

| Locale | Today                            | After                            |
| ------ | -------------------------------- | -------------------------------- |
| `pl`   | Spróbuj ponownie z okładką       | Ponów tylko okładkę              |
| `cs`   | Zkusit znovu s titulním obrázkem | Zkusit znovu jen titulní obrázek |
| `ru`   | Повторить с обложкой             | Повторить только обложку         |
| `uk`   | Повторити з обкладинкою          | Повторити лише обкладинку        |

The other 19 locales are re-read by the implementer against `en`'s "Try the cover again": a label that says the cover is the
only thing retried stays, and any other that is ambiguous is fixed in the same change and listed in the PR. Key parity across
all 23 locales is the repository's existing check; no key is added or renamed.

**F2. The journey skips when it cannot run.** `01-S8c` decides whether the workspace has two colleagues **before** it waits for
the second option: after opening the picker it waits for the picker's first option **or** the "nobody else" line, counts the
options, and calls `test.skip(count < 2, 'the workspace has fewer than two colleagues')` with the count in the message. It never
waits on `options.nth(1)` for a roster that cannot have one. The seed's precondition ("the demo workspace seeds at least two
colleagues") is stated in the test's header comment, so a seed change that removes one is read as a skip with a reason and not as
a timeout.

**Acceptance seam:** F1: the existing locale-parity test, plus a test that none of the four values equals the old string and each
contains the cover noun. F2: the Playwright journey (`e2e/browser/trips-core.e2e.ts`, `01-S8c`) with a workspace of one
colleague reports "skipped" with the message, and with two it runs as before. **Dependencies:** none. **Risk:** low (one catalogue
value in four locales; a guard in a test).

### Alternatives considered, and why they lost

- **One big pull request.** The findings touch a shared component, a dialog, a server-adjacent module and a journey; one review
  could not hold all of them and a revert would lose the safe parts with the risky one. Six slices each ship value alone.
- **A batch add-members endpoint for the progress finding.** It would remove the sequential loop and the wait. It is a server and
  authorisation change (one call that may partly succeed needs a result per person), outside this ticket's scope ("server
  authorization changes" are out of scope). Visible progress plus a per-call bound answers the finding without it. If the wait
  proves too long in practice, the batch endpoint is the next step and the progress API of D3 survives it.
- **Removing the keyboard on every touch device.** Simpler than C2, but it would stop a person from searching a list of 40 on a
  phone without a second tap. The 8-option threshold keeps the keyboard where search is the point.
- **Making the keyboard decision from this spec's reading of the source.** The claim is about a device. Slice C measures it.
- **A second identifier (email) in the picker for same-named colleagues.** Exposes data the roster was designed not to carry.
  Left as a product decision (D5).
- **Folding `canModerate` into the invite predicate.** The expressions match today; the concepts do not, and a future change to
  one should not move the other.

## 📝 Where every finding went

| #   | Finding in #1535 (body or comment)                                  | Where                           |
| --- | ------------------------------------------------------------------- | ------------------------------- |
| 1   | Active-option contrast below 3:1                                    | **Owned by #954**; nothing here |
| 2   | Listbox unmounts, `aria-controls` dangles, no-results not announced | Slice A1, A2                    |
| 3   | Search lower-cases only (`lukasz` / `Łukasz`)                       | Slice A3                        |
| 4   | Tags documented as removable have no control; Backspace silent      | Slice B1, B2                    |
| 5   | Long unbroken names overflow the trigger                            | Slice B3                        |
| 6   | Autofocus raises the keyboard on a phone (needs a device check)     | Slice C (evidence first)        |
| 7   | People skeleton height differs from the resolved state              | Slice D1                        |
| 8   | Button and toast do not name the destination after a people failure | Slice D2                        |
| 9   | Button reads "Creating the trip" for the whole add loop             | Slice D3                        |
| 10  | Same display name looks identical in the picker; use the avatar     | Slice D5 (limit stated)         |
| 11  | Third copy of the editor/viewer list and the "may invite" rule      | Slice E1, E2, E3                |
| 12  | Server accepts `role: 'owner'`; note, not a rule                    | Slice E4 (documentation only)   |
| 13  | `01-S8c` assumes two colleagues and times out                       | Slice F2                        |
| 14  | Comment: cover retry wording in `pl`, `cs`, `ru`, `uk`              | Slice F1                        |

## 📝 Test seams

| Slice | Seam                                                                       | Project        |
| ----- | -------------------------------------------------------------------------- | -------------- |
| A     | `Combobox`, `MultiCombobox` rendered and driven as a person does           | `ui`           |
| B     | `MultiCombobox` (names, focus, status line); width verified in D's journey | `ui`, browser  |
| C     | Evidence table on two phones; `Combobox` with a mocked `matchMedia`        | manual, `ui`   |
| D     | `NewTripDialog` (labels, toast, progress, timeout); the dialog's top edge  | `ui`, browser  |
| E     | The role module's exports; existing dialog and People screen tests         | `ui`, `server` |
| F     | Locale parity; the `01-S8c` journey with one and with two colleagues       | `ui`, browser  |

New browser cases go in `e2e/browser/*.e2e.ts` through `browserTest()` and register `test.finish()` (`.ai/specs/AGENTS.md`).

## 📝 Out of scope

- Any application change in this pull request. This is a specification only.
- Server authorisation changes, including any restriction on `addTripMemberFn`'s `role`.
- A batch add-members endpoint.
- The active-option contrast fix (#954).
- A second identifier for same-named colleagues (a product and privacy decision, D5).
- Creating the slices' issues in this run. They are filed when the first slice is picked up.

## 📝 Resolved assumptions

| #   | Question                                                                    | Applied default                                                                   | Why                                                                                                           |
| --- | --------------------------------------------------------------------------- | --------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------- |
| 1   | Does a plain accent strip make `lukasz` find `Łukasz`?                      | No: `Ł` has no decomposition; an explicit table is part of the fold (A3)          | Checked against Unicode normalisation semantics; the table is the minimum that satisfies the issue            |
| 2   | Where do the tag remove buttons go, given a button cannot contain a button? | Tags move out of the trigger into a sibling list inside one bordered wrapper (B1) | The only valid markup that keeps the trigger a single button                                                  |
| 3   | What is the per-call bound for the add loop?                                | 20 seconds, recorded as `unconfirmed` (D3)                                        | Reuses the outcome a thrown call already gets, and never claims a write did not land                          |
| 4   | Should the dialog retry people in place?                                    | No (D4)                                                                           | The People screen shows the real membership; a second in-dialog path would have to reproduce it               |
| 5   | How many options count as "a handful" for the phone rule?                   | 8 or fewer (C2), one constant                                                     | Short enough to read without scrolling on a phone; confirmed or dropped by C1's evidence                      |
| 6   | Is the failure state of the People field exempt from the reserved height?   | Yes, as the only exception, stated in D's pull request (D1)                       | It is an error path after a failed read; reserving room for a retry button in every success would waste space |

## 📝 Risks

- **Slice D is the only slice with a behavioural risk**: the loop's timeout changes how a slow server is reported. It reports
  `unconfirmed`, never "not added", so no false claim is made.
- **Slice C may ship nothing.** That is a valid outcome, not a failure, and is written into C3.
- **A changed `Listbox` and #954's change to the option row meet in one file.** They touch different lines (the container and the
  status region versus the row's `className`); the second to land rebases onto the first.
