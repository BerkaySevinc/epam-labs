# User Story: Delete a Task with Confirmation

**Story ID:** STORY-01.04
**Epic Reference:** EPIC-01 — Core Kanban Board
**Author:** Berkay
**Status:** Draft
**Sprint / Iteration:** TBD
**Last Updated:** 2026-05-18

---

## 1. User Story

> As **Maya Patel**,
> I want to delete a task only after confirming my intent,
> so that I do not accidentally remove a task I still need and lose work I cannot easily recreate.

---

## 2. Acceptance Criteria

- [ ] **AC-01:** Given a task card is visible in any column, when the user hovers over or focuses the card, then a delete icon (trash icon) becomes visible on the card — it is not visible by default to keep the board uncluttered.
- [ ] **AC-02:** Given a task card is visible, when the user clicks the delete icon, then a confirmation prompt appears containing the text "Delete this task?" and two buttons: "Delete" (destructive, visually distinct) and "Cancel".
- [ ] **AC-03:** Given the confirmation prompt is open, when the user clicks "Delete", then the task card is removed from its column, the column's task count decrements by 1, and the confirmation prompt closes.
- [ ] **AC-04:** Given the confirmation prompt is open, when the user clicks "Cancel" or presses Escape, then the prompt closes and the task remains in its column unchanged.
- [ ] **AC-05:** Given the confirmation prompt is open, when the user clicks the delete icon on a different task card (i.e., tries to open a second prompt), then the existing prompt closes without deleting anything and a new prompt opens for the second task — only one confirmation prompt is open at a time.

---

## 3. Technical Notes

**Edge Cases to Watch:** The delete icon click must not trigger the card's edit mode (story 01.03) — the icon's click handler must call `event.stopPropagation()`. AC-05 (one prompt at a time) prevents a double-delete bug if the prompt is not modal-locked.

---

## 4. Estimation

**Story Points:** 2

**Confidence:** High

**Split Suggestion:** Not applicable — scope is tightly bounded.

---

## 5. INVEST Checklist

- [x] **I — Independent:** Requires STORY-01.01 and STORY-01.02 (tasks must exist to delete), but does not depend on edit (01.03) or priority (01.05).
- [x] **N — Negotiable:** The visual style of the confirmation (inline tooltip, modal dialog, or browser `confirm()`) is open for discussion — the prompt content and button labels are defined.
- [x] **V — Valuable:** Maya avoids a frustrating data-loss experience; the confirmation gate is an explicit PRD requirement (FR-03) and directly addresses her pain point with losing tasks.
- [x] **E — Estimable:** Confirmation prompt + state removal is well-understood; 2 points is a confident estimate.
- [x] **S — Small:** Single interaction path with one error edge case. Completable in 1 day.
- [x] **T — Testable:** All five ACs are observable and binary. AC-03 count decrement is directly assertable in React Testing Library.

---

## Appendix

### Definition of Done

- [ ] All acceptance criteria pass in the staging environment.
- [ ] Unit and integration tests written and passing.
- [ ] Code reviewed and approved by at least one peer.
- [ ] No new linting errors or type errors introduced.
- [ ] Relevant documentation updated (API docs, README, changelog).
- [ ] Vitest test confirms that clicking "Delete" removes exactly one task and updates the column count by exactly -1, with no other column affected.
- [ ] Vitest test confirms that clicking the delete icon does not open the task edit mode (no event propagation to card click handler).

### Open Questions

| # | Question | Owner | Due |
|---|----------|-------|-----|
| 1 | Should the delete icon be visible only on hover, or always visible? Always-visible adds clutter; hover-only is inaccessible without keyboard. This choice must align with EPIC-04 keyboard accessibility work. | Berkay | Before story starts |

### Revision History

| Version | Date | Author | Changes |
|---------|------|--------|---------|
| 1.0 | 2026-05-18 | Berkay | Initial draft |
