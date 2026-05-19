# User Story: Edit Task Title and Description Inline

**Story ID:** STORY-01.03
**Epic Reference:** EPIC-01 — Core Kanban Board
**Author:** Berkay
**Status:** Draft
**Sprint / Iteration:** TBD
**Last Updated:** 2026-05-18

---

## 1. User Story

> As **Alex Chen**,
> I want to edit a task's title and description by clicking on it,
> so that I can correct or refine a task without interrupting my current workflow with a separate editing screen.

---

## 2. Acceptance Criteria

- [ ] **AC-01:** Given a task card exists in any column, when the user clicks the task card, then the task enters edit mode — the title and description are editable and the title input is focused automatically.
- [ ] **AC-02:** Given the task is in edit mode and the user has changed the title, when the user moves focus away from the title field (blur) or presses Enter, then the task card in the column displays the updated title immediately.
- [ ] **AC-03:** Given the task is in edit mode, when the user presses Escape, then edit mode closes and the task card displays the original title and description — no changes are saved.
- [ ] **AC-04:** Given the task is in edit mode, when the user deletes all characters from the title field and attempts to save (blur or Enter), then the save is blocked and an inline error message "Title is required" appears below the title field — the task card retains its previous title.
- [ ] **AC-05:** Given the task is in edit mode, when the user enters a description that reaches 500 characters, then the textarea stops accepting further characters and a counter label shows "500 / 500".

---

## 3. Technical Notes

**Edge Cases to Watch:** The open question of modal vs. inline expansion (EPIC-01 Appendix, Question 1) must be resolved before this story begins — the edit interaction model determines component structure and directly affects EPIC-04 accessibility work. If modal is chosen, the modal must trap focus while open.

---

## 4. Estimation

**Story Points:** 3

**Confidence:** Medium

**Split Suggestion:** If modal is chosen as the edit pattern, split into (1) read-only task detail modal that opens on click, (2) enable inline editing within the modal with save/cancel controls.

---

## 5. INVEST Checklist

- [x] **I — Independent:** Can be built and shipped after STORY-01.01 and STORY-01.02; does not depend on delete (01.04) or priority (01.05).
- [x] **N — Negotiable:** The edit interaction pattern (modal vs. inline expansion) is actively open for discussion — the story defines the behavior, not the implementation shape.
- [x] **V — Valuable:** Alex can correct task titles and add descriptions after the fact — essential for a board he updates throughout the day.
- [x] **E — Estimable:** 3 points reflects medium confidence due to the unresolved modal vs. inline question; estimate will tighten once that decision is made.
- [x] **S — Small:** Scoped to title and description editing only — no priority editing (story 01.05), no deletion. Completable in 1–2 days once the edit pattern is decided.
- [x] **T — Testable:** All five ACs are observable and binary. AC-04 (empty title blocked) and AC-03 (Escape cancels) are directly testable with React Testing Library.

---

## Appendix

### Definition of Done

- [ ] All acceptance criteria pass in the staging environment.
- [ ] Unit and integration tests written and passing.
- [ ] Code reviewed and approved by at least one peer.
- [ ] No new linting errors or type errors introduced.
- [ ] Relevant documentation updated (API docs, README, changelog).
- [ ] If a modal is used, Vitest test confirms focus is trapped inside the modal while open (no Tab key escape).
- [ ] Edit mode does not activate when the user clicks the delete icon on the card (icon must stop event propagation).

### Open Questions

| # | Question | Owner | Due |
|---|----------|-------|-----|
| 1 | Modal or inline expansion? This decision must be made before this story enters the sprint — it affects component structure, animation, and EPIC-04 keyboard trapping work. | Berkay | Before story starts |

### Revision History

| Version | Date | Author | Changes |
|---------|------|--------|---------|
| 1.0 | 2026-05-18 | Berkay | Initial draft |
