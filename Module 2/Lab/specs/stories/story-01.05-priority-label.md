# User Story: Assign and Display a Priority Label

**Story ID:** STORY-01.05
**Epic Reference:** EPIC-01 — Core Kanban Board
**Author:** Berkay
**Status:** Draft
**Sprint / Iteration:** TBD
**Last Updated:** 2026-05-18

---

## 1. User Story

> As **Alex Chen**,
> I want to tag a task with a priority level (High, Medium, or Low),
> so that I can immediately identify which tasks need my attention first when I scan the board during a busy workday.

---

## 2. Acceptance Criteria

- [ ] **AC-01:** Given a task is in edit mode, when the user views the priority selector, then three options are visible: "High", "Medium", and "Low" — with no option pre-selected when the task was created without a priority.
- [ ] **AC-02:** Given the user selects "High" priority and saves the task, when the task card is rendered in the column, then a badge showing the text "High" and a red background color is visible on the card — both the text label and the color are present simultaneously (NFR-10: color is not the sole indicator).
- [ ] **AC-03:** Given the user selects "Medium" priority and saves, when the task card is rendered, then a badge showing "Medium" with an amber background is visible; "Low" priority renders a "Low" badge with a green background.
- [ ] **AC-04:** Given a task card with a "High" priority badge, when the user reopens edit mode and changes the priority to "Low", then the card updates to show the "Low" badge with green background immediately on save — the "High" badge is no longer visible.
- [ ] **AC-05:** Given a task was created without selecting a priority, when the task card is rendered, then no priority badge or label appears on the card — blank is a valid and visually clean state.

---

## 3. Technical Notes

**Data / Schema:** Priority field on the `Task` type: `priority: 'high' | 'medium' | 'low' | null`. A `null` value means no priority is assigned and no badge renders.

**Edge Cases to Watch:** The priority badge must never rely on color alone (NFR-10). If CSS fails to load (e.g., missing stylesheet), the text label must still convey priority. Use `aria-label` on the badge element as an additional fallback.

---

## 4. Estimation

**Story Points:** 2

**Confidence:** High

**Split Suggestion:** Not applicable — scope is tightly bounded.

---

## 5. INVEST Checklist

- [x] **I — Independent:** Can be built after STORY-01.02 (task creation) and STORY-01.03 (edit mode); does not depend on delete (01.04).
- [x] **N — Negotiable:** The visual design of the badge (pill shape, icon + text, text only) is open for discussion; the three priority levels and the NFR-10 text+color rule are fixed.
- [x] **V — Valuable:** Alex can triage his board visually at a glance — without priority labels, all tasks look identical and he must read each one to assess urgency.
- [x] **E — Estimable:** A selector in edit mode plus a badge on the card with three fixed states — 2 points is a confident estimate.
- [x] **S — Small:** Scoped to priority assignment and display only. Completable in 1 day.
- [x] **T — Testable:** All five ACs are observable and binary. AC-05 (no badge for null priority) and AC-02 (text label present alongside color) are directly assertable in React Testing Library.

---

## Appendix

### Definition of Done

- [ ] All acceptance criteria pass in the staging environment.
- [ ] Unit and integration tests written and passing.
- [ ] Code reviewed and approved by at least one peer.
- [ ] No new linting errors or type errors introduced.
- [ ] Relevant documentation updated (API docs, README, changelog).
- [ ] Vitest snapshot test for each priority state (high, medium, low, null) confirms badge text and CSS class — no magic color strings in component logic.
- [ ] axe DevTools scan on the task card confirms no color-contrast violations for any priority badge state.

### Open Questions

| # | Question | Owner | Due |
|---|----------|-------|-----|
| 1 | Should priority be selectable during initial task creation (in the "+ Add Task" form), or only via edit mode afterward? Adding it to the creation form increases the form's surface area but is more efficient for Alex's workflow. | Berkay | Before story starts |

### Revision History

| Version | Date | Author | Changes |
|---------|------|--------|---------|
| 1.0 | 2026-05-18 | Berkay | Initial draft |
