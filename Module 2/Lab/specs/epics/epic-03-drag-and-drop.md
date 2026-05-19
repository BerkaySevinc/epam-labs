# Epic: Drag and Drop

**Epic ID:** EPIC-03
**PRD Reference:** prd-task-board.md
**Author:** Berkay
**Status:** Draft
**Target Release:** TBD
**Last Updated:** 2026-05-18

---

## 1. Description

This epic adds drag-and-drop interaction to the board, letting users move task cards between columns and reorder them within a column by grabbing and dropping. Alex Chen benefits most — his primary workflow is triaging tasks rapidly across the pipeline, and mouse-driven DnD is the fastest way to do that without leaving his current flow. This capability is the primary interaction model called out in the PRD scope and directly contributes to the "Time-to-first-task" metric by reducing the friction of moving tasks once captured.

---

## 2. Primary Persona

**Persona:** Alex Chen

**Why this persona:** Alex needs to move tasks through the pipeline (To Do → In Progress → Done) quickly while context-switching between client projects — DnD makes this a single gesture rather than a multi-click flow, which matters when he is billing hourly and managing cognitive load.

---

## 3. Success Criteria

| # | Criterion | Verification Method |
|---|-----------|---------------------|
| 1 | A user can drag a task from any column and drop it onto any other column; the task appears in the target column and the column counts update in real time — contributing to the "Time-to-first-task" PRD metric by making task movement a single gesture. | Manual QA across Chrome, Firefox, and Edge on a trackpad and a mouse |
| 2 | Dragging and releasing a task outside any valid column snaps the card back to its original position with no state change (FR-14). | Automated Vitest + React Testing Library test simulating a drop outside all column drop zones |
| 3 | All DnD interactions (drag start, hover, drop) produce a visible response within 100ms (NFR-02). | Manual QA stopwatch measurement across 10 drag operations with a board containing 50 tasks |
| 4 | Task order within a column after a reorder operation persists correctly in localStorage, verified by refreshing the page and confirming the order is restored. | Automated Vitest integration test: reorder tasks, simulate page reload, assert order matches |

---

## 4. Scope & Complexity

**Size Estimate:** S

**Justification:** Covers exactly 3 FRs with a tightly bounded scope: cross-column move, intra-column reorder, and invalid-drop snap-back. The main technical risk is the DnD library/approach decision (native HTML5 API vs. @dnd-kit); once resolved, implementation is straightforward. No new data model changes — this epic calls the persistence layer built in EPIC-02.

### What This Epic Covers

- FR-12: Drag a task card and drop it onto any column to move it; column highlights on hover
- FR-13: Reorder task cards within a column via drag and drop; order persists
- FR-14: Snap task card back to original position on drop outside a valid target
- NFR-02: DnD interactions (drag start, hover, drop) respond within 100ms

### What This Epic Does Not Cover

- Keyboard-accessible equivalent of drag and drop (move task via detail view dropdown) — handled by EPIC-04 as FR-05
- Persistence of task order — EPIC-03 calls the persistence utilities built in EPIC-02; it does not own the write logic
- Task creation or editing during a drag session — out of scope

---

## 5. Dependencies

| # | Dependency | Type | Owner | Status |
|---|------------|------|-------|--------|
| 1 | EPIC-01 delivered: task card components exist and render in the three-column layout | Epic | Berkay | Not Started |
| 2 | Decision on DnD implementation approach (native HTML5 Drag and Drop API vs. @dnd-kit/core) must be made before this epic starts — it determines card markup, event handling, and accessibility attributes | Design decision | Berkay | Not Started |
| 3 | EPIC-02 persistence utilities exist so that post-drop order changes can be written to localStorage | Epic | Berkay | Not Started |

**Blocking:** Yes — EPIC-01 must be complete (task cards must exist) and the DnD approach must be decided before this epic can begin. EPIC-02 should be complete or in progress to ensure order changes are persisted, though the DnD interactions themselves can be developed against in-memory state temporarily.

---

## 6. User Stories

> Stories have not been defined yet. Break this epic down into stories before development begins.

| Story ID | Title | Status | Assignee |
|----------|-------|--------|----------|
| STORY-03.01 | Set up DnD provider and wire drag context to task cards | Not Started | — |
| STORY-03.02 | Drag a task card to a different column | Not Started | — |
| STORY-03.03 | Reorder tasks within the same column via drag | Not Started | — |
| STORY-03.04 | Snap task back to original position on invalid drop | Not Started | — |

**Story count estimate:** 4–5 stories

---

## Appendix

### Open Questions

| # | Question | Owner | Due |
|---|----------|-------|-----|
| 1 | Native HTML5 DnD API vs. @dnd-kit/core? Native requires no extra dependency but has poor touch support and limited customization. @dnd-kit is well-maintained but adds a dependency. `agents.md` prefers minimal dependencies — final call needed before STORY-03.01. | Berkay | Before EPIC-03 starts |
| 2 | Should dragging a task card show a ghost/clone while dragging, or move the original card? The visual approach affects perceived responsiveness (NFR-02). | Berkay | Before STORY-03.01 |

### Notes & Context

- If @dnd-kit is chosen, it should be the only DnD dependency. Do not install both @dnd-kit and react-beautiful-dnd.
- The column hover-highlight behavior (FR-12) should use a CSS class toggle, not inline style, to avoid layout recalculation on every drag frame.

### Revision History

| Version | Date | Author | Changes |
|---------|------|--------|---------|
| 1.0 | 2026-05-18 | Berkay | Initial draft |
