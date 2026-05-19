# User Story: Create a Task

**Story ID:** STORY-01.02
**Epic Reference:** EPIC-01 — Core Kanban Board
**Author:** Berkay
**Status:** Draft
**Sprint / Iteration:** TBD
**Last Updated:** 2026-05-18

---

## 1. User Story

> As **Alex Chen**,
> I want to add a new task to the To Do column by typing a title and confirming,
> so that I can capture a work item in under 60 seconds without breaking my current focus.

---

## 2. Acceptance Criteria

- [ ] **AC-01:** Given the board is visible and no input field is focused, when the user clicks the "+ Add Task" button in the To Do column, then a form appears inside the To Do column containing a title input (focused automatically) and an optional description textarea.
- [ ] **AC-02:** Given the task form is open and a non-empty title has been entered, when the user presses Enter or clicks the confirm button, then a new task card appears as the last item in the To Do column and the To Do column header count increments by 1 — the form closes immediately.
- [ ] **AC-03:** Given the task form is open, when the user presses Escape, then the form closes and no task card is added to the column.
- [ ] **AC-04:** Given the task form is open, when the user enters a title of exactly 121 characters, then the input stops accepting characters at 120 and a counter label shows "120 / 120" — submitting a form with an empty title is not possible; the confirm button is disabled when the title field is empty.
- [ ] **AC-05:** Given a task has been created with a title value of `<script>alert(1)</script>`, when the task card is rendered in the column, then the browser does not execute any script — the full string is displayed as literal visible text on the card (NFR-05).

---

## 3. Technical Notes

**Data / Schema:** Task creation appends to the in-memory `Column.tasks` array. localStorage writes are out of scope — EPIC-02 owns persistence. Task shape: `{ id: string, title: string, description: string, priority: null, createdAt: string }`.

**Edge Cases to Watch:** The "+ Add Task" button must only appear in the To Do column in v1 — tasks always start in To Do. The form must not be submittable with an empty or whitespace-only title.

---

## 4. Estimation

**Story Points:** 3

**Confidence:** High

**Split Suggestion:** If the form implementation grows complex, split into (1) display and dismiss the form (AC-01, AC-03), (2) submit and validate the form (AC-02, AC-04, AC-05).

---

## 5. INVEST Checklist

- [x] **I — Independent:** Requires STORY-01.01 to be shipped (columns must exist), but does not depend on any other in-progress story in this epic.
- [x] **N — Negotiable:** The visual form placement (inline in column vs. floating overlay) is open to design discussion; the submission behavior and validation rules are fixed.
- [x] **V — Valuable:** Alex can capture a task and see it on the board — this is the first end-to-end user action in the entire product.
- [x] **E — Estimable:** Form component with validation and state update is well-understood; 3 points reflects the XSS AC which requires deliberate sanitization work.
- [x] **S — Small:** Scoped to task creation only — no edit, delete, or movement. Completable in 1–2 days.
- [x] **T — Testable:** All five ACs have observable, binary outcomes. AC-05 (XSS) is directly testable with a Vitest unit test asserting `textContent` vs `innerHTML`.

---

## Appendix

### Definition of Done

- [ ] All acceptance criteria pass in the staging environment.
- [ ] Unit and integration tests written and passing.
- [ ] Code reviewed and approved by at least one peer.
- [ ] No new linting errors or type errors introduced.
- [ ] Relevant documentation updated (API docs, README, changelog).
- [ ] Vitest test explicitly asserts that a script-tag title renders as `textContent` (plain text) and does not appear in `innerHTML` as an executable element.
- [ ] Character counter label is visible and updates live as the user types.

### Open Questions

| # | Question | Owner | Due |
|---|----------|-------|-----|
| 1 | Should description also have a live character counter, or just a hard stop at 500? Affects form layout. | Berkay | Before story starts |

### Revision History

| Version | Date | Author | Changes |
|---------|------|--------|---------|
| 1.0 | 2026-05-18 | Berkay | Initial draft |
