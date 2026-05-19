# Epic: Keyboard & Accessibility

**Epic ID:** EPIC-04
**PRD Reference:** prd-task-board.md
**Author:** Berkay
**Status:** Draft
**Target Release:** TBD
**Last Updated:** 2026-05-18

---

## 1. Description

This epic gives the user complete keyboard control over the board and brings the UI into WCAG 2.1 AA compliance, ensuring every task operation is achievable without touching a mouse. Alex Chen benefits most — his core goal is to manage tasks without switching from keyboard to mouse during a coding session, and this epic makes that possible by adding task-movement shortcuts, a quick-capture shortcut, and a keyboard-accessible alternative to drag and drop. Completing this epic fulfills PRD Goal 2 (full keyboard control) and drives the "Keyboard task completion" success metric (100% of the create → move → done flow without mouse interaction).

---

## 2. Primary Persona

**Persona:** Alex Chen

**Why this persona:** Alex's explicit goal is to "move tasks through the pipeline quickly without leaving the keyboard" — his pain point is that existing tools force mouse interaction even for simple status changes, breaking his coding flow.

---

## 3. Success Criteria

| # | Criterion | Verification Method |
|---|-----------|---------------------|
| 1 | A user with no prior knowledge of the shortcuts can create a task, move it to In Progress, and move it to Done using only the keyboard — maps directly to the "Keyboard task completion" PRD metric (100% success rate). | Manual QA checklist executed by a tester who has not read shortcut documentation; recorded across 5 runs |
| 2 | All interactive elements (task cards, column headers, board selector, buttons, modals) are reachable and operable via Tab and arrow keys with no keyboard traps (WCAG 2.1 AA, NFR-08). | axe DevTools automated scan with zero critical or serious violations; supplemented by manual keyboard-only walkthrough |
| 3 | Every drag-and-drop operation (move task to column, reorder task) has a keyboard-accessible equivalent that produces the same result (NFR-09). | Manual QA: complete the UC-02 and UC-03 use cases without a mouse using only keyboard controls |
| 4 | Color is never the sole indicator of task priority — each priority label renders both a color badge and a visible text label (NFR-10). | Visual regression test screenshot compared against design baseline; axe DevTools scan for color-contrast violations |

---

## 4. Scope & Complexity

**Size Estimate:** M

**Justification:** Covers 4 FRs including a keyboard-accessible DnD alternative, three distinct shortcut behaviors, and a full WCAG 2.1 AA accessibility audit with remediation. The audit scope spans every component built in EPIC-01 through EPIC-03, making this the widest-touching epic despite having the fewest new FRs.

### What This Epic Covers

- FR-05: Move a task to any column via the task detail view (keyboard-accessible alternative to DnD; satisfies NFR-09)
- FR-15: Open the new task form when the user presses `N` while no input is focused
- FR-16: Move the focused task to the next column with `→` and to the previous column with `←`; ignored at column boundaries
- FR-17: Display a keyboard shortcut reference overlay when the user presses `?`
- NFR-08: All interactive elements reachable and operable via keyboard alone, WCAG 2.1 AA
- NFR-09: Keyboard-accessible equivalent for every DnD operation
- NFR-10: Priority labels include both a color badge and a visible text label (color is not the sole indicator)

### What This Epic Does Not Cover

- Task creation UI and form — built in EPIC-01; this epic only adds the `N` shortcut trigger
- Drag-and-drop mechanics — built in EPIC-03; this epic adds the non-DnD keyboard alternative
- Board navigation keyboard shortcut (e.g., `1`–`5` to switch boards) — not in the PRD, out of scope for v1
- Screen reader testing beyond WCAG 2.1 AA automated scan — deferred to a future accessibility sprint

---

## 5. Dependencies

| # | Dependency | Type | Owner | Status |
|---|------------|------|-------|--------|
| 1 | EPIC-01 delivered: task cards, column layout, and all task CRUD components exist and are keyboard-focusable at a basic level | Epic | Berkay | Not Started |
| 2 | EPIC-02 delivered: board switching and board management UI exist (needed for full keyboard-reachability audit scope) | Epic | Berkay | Not Started |
| 3 | EPIC-03 delivered or in progress: DnD interaction approach is final, so the keyboard alternative in FR-05 mirrors the same state transitions | Epic | Berkay | Not Started |

**Blocking:** Yes — EPIC-01 and EPIC-02 must be complete before the accessibility audit can cover the full UI surface. EPIC-03 should be finalized first so FR-05 mirrors the correct DnD state transitions, but EPIC-04 shortcut work (FR-15, FR-16) can begin in parallel with EPIC-03.

---

## 6. User Stories

> Stories have not been defined yet. Break this epic down into stories before development begins.

| Story ID | Title | Status | Assignee |
|----------|-------|--------|----------|
| STORY-04.01 | Move a task to a different column via the task detail view | Not Started | — |
| STORY-04.02 | Focus task cards with keyboard Tab navigation | Not Started | — |
| STORY-04.03 | Move the focused task with ← / → keyboard shortcuts | Not Started | — |
| STORY-04.04 | Open the new task form with the N keyboard shortcut | Not Started | — |
| STORY-04.05 | Show a keyboard shortcut reference overlay on ? | Not Started | — |
| STORY-04.06 | Audit and remediate WCAG 2.1 AA violations across the full UI | Not Started | — |

**Story count estimate:** 6–8 stories

---

## Appendix

### Open Questions

| # | Question | Owner | Due |
|---|----------|-------|-----|
| 1 | Should `→` / `←` shortcuts move the card immediately (optimistic) or open a confirmation? Immediate is faster; confirmation prevents accidental moves. Decide before STORY-04.03. | Berkay | Before STORY-04.03 starts |
| 2 | How should keyboard focus behave after a task is moved to a new column with `→`? Follow the card to the new column, or stay on the card's former position? Decide before STORY-04.03. | Berkay | Before STORY-04.03 starts |
| 3 | Should `?` shortcut overlay be dismissible with `Escape` only, or also by clicking outside? Both are WCAG-compliant but affect implementation of the modal trap. | Berkay | Before STORY-04.05 starts |

### Notes & Context

- The accessibility audit story (STORY-04.06) covers all components across EPIC-01, EPIC-02, and EPIC-03. It should be the last story in this epic to ensure full coverage.
- FR-16 (`→` / `←` shortcuts) must not fire when focus is inside a text input or the task creation form — key binding guard is required.
- FR-15 (`N` shortcut) similarly must not trigger when any input, textarea, or contenteditable element is focused.

### Revision History

| Version | Date | Author | Changes |
|---------|------|--------|---------|
| 1.0 | 2026-05-18 | Berkay | Initial draft |
