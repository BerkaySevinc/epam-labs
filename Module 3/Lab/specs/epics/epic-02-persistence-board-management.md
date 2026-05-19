# Epic: Persistence & Board Management

**Epic ID:** EPIC-02
**PRD Reference:** prd-task-board.md
**Author:** Berkay
**Status:** Draft
**Target Release:** TBD
**Last Updated:** 2026-05-18

---

## 1. Description

This epic makes the task board production-ready by persisting all state to localStorage and enabling the user to manage up to 5 named project boards. Maya Patel benefits most — her biggest frustration is losing task data on browser clear or device switch, and this epic guarantees zero data loss across normal browser usage. Completing this epic directly drives the "localStorage reliability" PRD success metric (0 data loss events in 100 refresh cycles) and fulfills PRD Goal 3 (zero task data loss) and Goal 4 (5 concurrent boards).

---

## 2. Primary Persona

**Persona:** Maya Patel

**Why this persona:** Maya has experienced losing tasks on browser clear and finds it "frustrating" — this epic eliminates that pain entirely by writing every change to localStorage synchronously before the UI acknowledges the action, and by gracefully recovering from corrupted state rather than crashing.

---

## 3. Success Criteria

| # | Criterion | Verification Method |
|---|-----------|---------------------|
| 1 | Board state (all boards, columns, tasks, order) is fully and correctly restored after 100 consecutive browser refreshes across boards with 5, 50, and 200 tasks — maps to "localStorage reliability" PRD metric. | Automated Vitest integration test suite run in CI on every PR |
| 2 | The localStorage read/write cycle completes in under 50ms for a board with up to 200 tasks across 5 boards (NFR-03). | Performance.now() timing assertion in a Vitest test with a seeded 200-task dataset |
| 3 | When localStorage contains a corrupted or missing entry, the app initializes a blank default board and logs a console warning — no uncaught error or blank screen. | Automated Vitest test that seeds `localStorage` with invalid JSON before mount |
| 4 | The app makes zero outbound network requests for user data during any board or task operation (NFR-04). | Chrome DevTools Network panel manual audit with "Fetch/XHR" filter; confirmed in a PR checklist |

---

## 4. Scope & Complexity

**Size Estimate:** M

**Justification:** Requires designing a stable localStorage schema for the full board/task data model, implementing all board CRUD operations (create, rename, delete, switch), and building the persistence layer that all other epics depend on for data durability. The graceful corruption-recovery path (FR-20) adds non-trivial branching logic.

### What This Epic Covers

- FR-08: Create up to 5 named project boards (name max 60 characters)
- FR-09: Switch between boards from a persistent top-level navigation element
- FR-10: Rename a board via inline double-click
- FR-11: Delete a board and all its tasks after a confirmation prompt that states the board name
- FR-18: Synchronously write full board state to localStorage after every data-modifying action
- FR-19: Restore complete board state from localStorage on page load
- FR-20: Handle missing or corrupted localStorage entry gracefully; initialize default board and log a warning
- NFR-03: localStorage R/W completes in under 50ms for up to 200 tasks across 5 boards
- NFR-04: Zero outbound network requests for user data
- NFR-06: All features operate fully offline after initial page load
- NFR-07: No user action results in data loss; writes complete before UI acknowledges the action

### What This Epic Does Not Cover

- Task CRUD (create, edit, delete) — handled by EPIC-01
- Drag and drop reordering that affects task order in localStorage — EPIC-03 will call the same persistence layer built here
- Keyboard shortcuts for board navigation — handled by EPIC-04
- Cloud sync or cross-device sharing — explicitly out of scope in the PRD

---

## 5. Dependencies

| # | Dependency | Type | Owner | Status |
|---|------------|------|-------|--------|
| 1 | EPIC-01 delivered: Board, Column, and Task TypeScript types exist in `src/types/`; the board renders and tasks can be created in memory | Epic | Berkay | Not Started |
| 2 | localStorage key schema documented in `agents.md` before implementation begins — `BOARD_STATE` and `USER_SETTINGS` keys are pre-registered | Technical | Berkay | Not Started |

**Blocking:** Yes — EPIC-01 must be complete before this epic can begin, as the data model and board component it persists must already exist.

---

## 6. User Stories

> Stories have not been defined yet. Break this epic down into stories before development begins.

| Story ID | Title | Status | Assignee |
|----------|-------|--------|----------|
| STORY-02.01 | Initialize localStorage schema and write/read utilities | Not Started | — |
| STORY-02.02 | Restore full board state from localStorage on page load | Not Started | — |
| STORY-02.03 | Handle missing or corrupted localStorage gracefully | Not Started | — |
| STORY-02.04 | Create and name a new project board | Not Started | — |
| STORY-02.05 | Switch between project boards from top navigation | Not Started | — |
| STORY-02.06 | Rename a board inline | Not Started | — |
| STORY-02.07 | Delete a board with a named confirmation prompt | Not Started | — |

**Story count estimate:** 7–9 stories

---

## Appendix

### Open Questions

| # | Question | Owner | Due |
|---|----------|-------|-----|
| 1 | Should localStorage writes be debounced for rapid successive actions (e.g., fast DnD reordering in EPIC-03), or always synchronous? PRD FR-18 says synchronous, but debounce may be needed for DnD performance. Resolve before EPIC-03 starts. | Berkay | Before EPIC-03 starts |
| 2 | What is the UX when the user tries to create a 6th board (at the 5-board cap)? Disabled button, inline error, or toast? Needs a design decision before STORY-02.04. | Berkay | Before STORY-02.04 starts |

### Notes & Context

- The `BOARD_STATE` localStorage key stores the entire state tree as serialized JSON. The schema (field names, nesting) must be considered stable after EPIC-02 ships — schema migrations are out of scope for v1.
- FR-11 (delete board) must display the board name in the confirmation prompt per the PRD note. This is a safety requirement, not a nice-to-have.

### Revision History

| Version | Date | Author | Changes |
|---------|------|--------|---------|
| 1.0 | 2026-05-18 | Berkay | Initial draft |
